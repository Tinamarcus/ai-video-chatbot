/**
 * Video Generation Utilities
 *
 * This file contains utilities for video generation using FAL AI.
 * The main video generation is handled by the /api/generate-video endpoint.
 */

// Video generation parameters interface
export interface VideoGenerationParams {
    prompt: string;
    aspect_ratio?: string; // "16:9" | "9:16" | "1:1" | "auto"
    resolution?: string; // "480p" | "720p" | "1080p" | "auto"
    duration?: number | string;
    model?: "wan-2.5" | "sora-2";
    image_url?: string;
    negative_prompt?: string;
    enable_prompt_expansion?: boolean;
    seed?: number;
    enable_safety_checker?: boolean;
}

// Video generation response interface
export interface VideoGenerationResponse {
    success: boolean;
    data?: {
        model?: "wan-2.5" | "sora-2";
        video_url: string;
        video: any;
        seed: number;
        actual_prompt: string;
        message: string;
    };
    error?: string;
    message?: string;
}

/**
 * Call the video generation API endpoint
 * @param params Video generation parameters
 * @returns Promise with video generation response
 */
export async function generateVideo(params: VideoGenerationParams): Promise<VideoGenerationResponse> {
    try {
        const response = await fetch("/api/generate-video", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(params),
        });

        if (!response.ok) {
            const error = await response.json();
            return {
                success: false,
                error: error.error || "Video generation failed",
                message: error.message || "Failed to generate video",
            };
        }

        return await response.json();
    } catch (error) {
        console.error("Video generation error:", error);
        return {
            success: false,
            error: error instanceof Error ? error.message : "Unknown error",
            message: "Failed to connect to video generation service",
        };
    }
}
