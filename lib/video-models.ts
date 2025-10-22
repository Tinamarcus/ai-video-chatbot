// Video generation models configuration
// This file defines all supported video generation models and their constraints

export type VideoModel = "wan-2.5" | "sora-2"

export interface ModelConfig {
  name: string
  description: string
  modelId: string
  inputType: "text" | "image"
  requiresImage: boolean
  supportedImageFormats?: string[]
  aspectRatios: string[]
  resolutions: string[]
  durations: number[]
  maxPromptLength: number
  estimatedTime: string
  costPerVideo: number
}

export const VIDEO_MODELS: Record<VideoModel, ModelConfig> = {
  "wan-2.5": {
    name: "WAN 2.5",
    description: "Text-to-Video: Fast & Budget-Friendly",
    modelId: "fal-ai/wan-25-preview/text-to-video",
    inputType: "text",
    requiresImage: false,
    aspectRatios: ["16:9", "9:16", "1:1"],
    resolutions: ["480p", "720p", "1080p"],
    durations: [5, 10],
    maxPromptLength: 800,
    estimatedTime: "1-3 minutes",
    costPerVideo: 0.10,
  },
  "sora-2": {
    name: "Sora 2",
    description: "Image-to-Video: Premium Hollywood Quality",
    modelId: "fal-ai/sora-2/image-to-video",
    inputType: "image",
    requiresImage: true,
    supportedImageFormats: ["PNG", "JPG", "WebP"],
    aspectRatios: ["auto", "16:9", "9:16"],
    resolutions: ["auto", "720p"],
    durations: [4, 8, 12],
    maxPromptLength: 5000,
    estimatedTime: "2-5 minutes",
    costPerVideo: 0.50,
  },
}

// Helper function to get available options for a model
export function getModelOptions(model: VideoModel) {
  return VIDEO_MODELS[model]
}

// Helper to validate if a parameter is available for a model
export function isValidForModel(
  model: VideoModel,
  param: string,
  value: any
): boolean {
  const config = VIDEO_MODELS[model]

  if (param === "aspectRatio") return config.aspectRatios.includes(value)
  if (param === "resolution") return config.resolutions.includes(value)
  if (param === "duration") return config.durations.includes(value)
  if (param === "prompt") return value.length <= config.maxPromptLength

  return true
}

// Helper to validate image format for Sora 2
export function isValidImageFormat(
  model: VideoModel,
  mimeType: string
): boolean {
  if (!VIDEO_MODELS[model].requiresImage) {
    return true // Image not required
  }

  const validMimeTypes = ["image/png", "image/jpeg", "image/webp"]
  return validMimeTypes.includes(mimeType)
}
