import { fal } from "@fal-ai/client";
import { NextRequest, NextResponse } from "next/server";
import { VIDEO_MODELS, VideoModel, isValidForModel } from "@/lib/video-models";

// Configure FAL client
if (process.env.FAL_KEY) {
    fal.config({
        credentials: process.env.FAL_KEY
    });
}

export const maxDuration = 60; // Allow up to 60 seconds for polling

export async function POST(req: NextRequest) {
    try {
        const {
            prompt,
            aspect_ratio = "16:9",
            resolution = "1080p",
            duration = "5",
            model = "wan-2.5",
            image_url,
        } = await req.json();

        // Validate model
        if (!["wan-2.5", "sora-2"].includes(model)) {
            return NextResponse.json(
                { error: "Invalid model selected" },
                { status: 400 }
            );
        }

        const selectedModel = model as VideoModel;
        const modelConfig = VIDEO_MODELS[selectedModel];

        // Validate required prompt
        if (!prompt || typeof prompt !== 'string') {
            return NextResponse.json(
                { error: "Prompt is required and must be a string" },
                { status: 400 }
            );
        }

        if (prompt.length > modelConfig.maxPromptLength) {
            return NextResponse.json(
                { error: `Prompt too long for ${modelConfig.name} (max ${modelConfig.maxPromptLength} chars)` },
                { status: 400 }
            );
        }

        // Validate aspect ratio for selected model
        if (!isValidForModel(selectedModel, "aspectRatio", aspect_ratio)) {
            return NextResponse.json(
                { error: `${modelConfig.name} does not support ${aspect_ratio} aspect ratio. Available: ${modelConfig.aspectRatios.join(", ")}` },
                { status: 400 }
            );
        }

        // Validate resolution for selected model
        if (!isValidForModel(selectedModel, "resolution", resolution)) {
            return NextResponse.json(
                { error: `${modelConfig.name} does not support ${resolution}. Available: ${modelConfig.resolutions.join(", ")}` },
                { status: 400 }
            );
        }

        // Validate duration for selected model
        const durationNum = typeof duration === 'string' ? parseInt(duration) : duration;
        if (!isValidForModel(selectedModel, "duration", durationNum)) {
            return NextResponse.json(
                { error: `${modelConfig.name} does not support ${duration}s duration. Available: ${modelConfig.durations.join("s, ")}s` },
                { status: 400 }
            );
        }

        // Validate image for Sora 2
        if (selectedModel === "sora-2" && !image_url) {
            return NextResponse.json(
                { error: "Image URL required for Sora 2 image-to-video model" },
                { status: 400 }
            );
        }

        console.log(`Starting video generation with ${selectedModel} model`);
        console.log(`Prompt: "${prompt}"`);
        console.log(`Settings: ${aspect_ratio}, ${resolution}, ${durationNum}s`);

        // Build input object based on model type
        const input: any = {
            prompt,
            aspect_ratio,
            resolution,
            duration: durationNum,
            enable_prompt_expansion: true,
            enable_safety_checker: true,
        };

        // Add image_url for Sora 2 (required for image-to-video)
        if (selectedModel === "sora-2" && image_url) {
            input.image_url = image_url;
            console.log(`Image URL provided for Sora 2`);
        }

        // Call FAL API with correct model
        const result = await fal.subscribe(modelConfig.modelId, {
            input,
            logs: true,
            onQueueUpdate: (update) => {
                if (update.status === "IN_PROGRESS") {
                    console.log(`[${selectedModel}] Video generation in progress...`);
                    if (update.logs) {
                        update.logs.forEach((log) => {
                            console.log(`[FAL] ${log.message}`);
                        });
                    }
                }
            },
        });

        console.log("Video generation completed successfully");

        // Return success response with video data and model info
        return NextResponse.json({
            success: true,
            data: {
                model: selectedModel,
                video_url: result.data.video.url,
                video: result.data.video,
                seed: result.data.seed,
                actual_prompt: result.data.actual_prompt,
                message: `Successfully generated ${durationNum}s video at ${resolution} resolution (${aspect_ratio} aspect ratio) using ${modelConfig.name}`,
            },
        });
    } catch (error) {
        console.error("Video generation error:", error);

        const errorMessage = error instanceof Error ? error.message : "Unknown error occurred";

        return NextResponse.json(
            {
                success: false,
                error: errorMessage,
                message: "Failed to generate video. Please check your prompt and try again.",
            },
            { status: 500 }
        );
    }
}
