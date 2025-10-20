import { fal } from "@fal-ai/client";
import { NextRequest, NextResponse } from "next/server";

// Configure FAL client
if (process.env.FAL_KEY) {
    fal.config({
        credentials: process.env.FAL_KEY
    });
}

export const maxDuration = 60; // Allow up to 60 seconds for polling

export async function POST(req: NextRequest) {
    try {
        const { prompt, aspect_ratio = "16:9", resolution = "1080p", duration = "5" } = await req.json();

        // Validate required prompt
        if (!prompt || typeof prompt !== 'string') {
            return NextResponse.json(
                { error: "Prompt is required and must be a string" },
                { status: 400 }
            );
        }

        if (prompt.length > 800) {
            return NextResponse.json(
                { error: "Prompt must be max 800 characters" },
                { status: 400 }
            );
        }

        console.log(`Starting video generation with prompt: "${prompt}"`);
        console.log(`Settings: ${aspect_ratio}, ${resolution}, ${duration}s`);

        // Call FAL API directly
        const result = await fal.subscribe("fal-ai/wan-25-preview/text-to-video", {
            input: {
                prompt,
                aspect_ratio,
                resolution,
                duration,
                enable_prompt_expansion: true,
                enable_safety_checker: true,
            },
            logs: true,
            onQueueUpdate: (update) => {
                if (update.status === "IN_PROGRESS") {
                    console.log("Video generation in progress...");
                    if (update.logs) {
                        update.logs.forEach((log) => {
                            console.log(`[FAL] ${log.message}`);
                        });
                    }
                }
            },
        });

        console.log("Video generation completed successfully");

        // Return success response with video data
        return NextResponse.json({
            success: true,
            data: {
                video_url: result.data.video.url,
                video: result.data.video,
                seed: result.data.seed,
                actual_prompt: result.data.actual_prompt,
                message: `Successfully generated ${duration}s video at ${resolution} resolution (${aspect_ratio} aspect ratio)`,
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
