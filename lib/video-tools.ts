import { fal } from "@fal-ai/client";
import { tool } from "ai";
import { z } from "zod";

// Configure fal client
if (process.env.FAL_KEY) {
    fal.config({
        credentials: process.env.FAL_KEY
    });
}

export const generateVideoTool = tool({
    description: "Generate a video from text using WAN 2.5 text-to-video model",
    parameters: z.object({
        prompt: z.string().describe("The text prompt for video generation"),
    }),
    execute: async ({ prompt }) => {
        try {
            console.log(`Generating video with prompt: "${prompt}"`);

            const result = await fal.subscribe("fal-ai/wan-25-preview/text-to-video", {
                input: {
                    prompt,
                    aspect_ratio: "16:9",
                    resolution: "1080p",
                    duration: "5",
                    enable_prompt_expansion: true,
                },
                logs: true,
                onQueueUpdate: (update) => {
                    if (update.status === "IN_PROGRESS") {
                        console.log("Video generation in progress...");
                        update.logs?.map((log) => log.message).forEach(console.log);
                    }
                },
            });

            console.log("Video generation completed:", result.data);

            return {
                success: true,
                video: result.data.video,
                seed: result.data.seed,
                actualPrompt: result.data.actual_prompt,
                message: `Successfully generated 5s video at 1080p resolution (16:9 aspect ratio)`
            };
        } catch (error) {
            console.error("Video generation error:", error);
            return {
                success: false,
                error: error instanceof Error ? error.message : "Unknown error occurred",
                message: "Failed to generate video. Please check your FAL_KEY and try again."
            };
        }
    },
});

export const videoTools = {
    generateVideo: generateVideoTool,
};
