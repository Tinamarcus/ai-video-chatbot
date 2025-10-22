'use client';

import { useState, useEffect, ChangeEvent } from 'react';
import { VideoIcon, X, Loader2, Check, Upload } from 'lucide-react';
import { generateVideo } from '@/lib/video-tools';
import { VIDEO_MODELS, VideoModel } from '@/lib/video-models';
import { fal } from '@fal-ai/client';

interface VideoGenerationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onVideoGenerated: (videoUrl: string, prompt: string, model: "wan-2.5" | "sora-2") => void;
}

export function VideoGenerationModal({
  isOpen,
  onClose,
  onVideoGenerated,
}: VideoGenerationModalProps) {
  // Model and image states
  const [selectedModel, setSelectedModel] = useState<VideoModel>('wan-2.5');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreviewUrl, setImagePreviewUrl] = useState<string>('');
  const [imageError, setImageError] = useState<string>('');

  // Video generation states
  const [prompt, setPrompt] = useState('');
  const [aspectRatio, setAspectRatio] = useState('16:9');
  const [resolution, setResolution] = useState('720p');
  const [duration, setDuration] = useState('5');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  // Get current model config
  const modelConfig = VIDEO_MODELS[selectedModel];

  // Update defaults when model changes
  useEffect(() => {
    // Reset aspect ratio to first available option if current isn't valid
    if (!modelConfig.aspectRatios.includes(aspectRatio)) {
      setAspectRatio(modelConfig.aspectRatios[0]);
    }

    // Reset resolution to first available option if current isn't valid
    if (!modelConfig.resolutions.includes(resolution)) {
      setResolution(modelConfig.resolutions[0]);
    }

    // Reset duration to first available option if current isn't valid
    if (!modelConfig.durations.map(String).includes(duration)) {
      setDuration(String(modelConfig.durations[0]));
    }

    // Clear image when switching from Sora 2 to WAN
    if (selectedModel === 'wan-2.5') {
      setImageFile(null);
      setImagePreviewUrl('');
      setImageError('');
    }
  }, [selectedModel, modelConfig, aspectRatio, resolution, duration]);

  // Handle image upload
  const handleImageUpload = (file: File) => {
    // Validate file type
    const validFormats = ['image/png', 'image/jpeg', 'image/webp'];
    if (!validFormats.includes(file.type)) {
      setImageError('Invalid format. Use PNG, JPG, or WebP');
      return;
    }

    // Validate file size (50MB max)
    if (file.size > 50 * 1024 * 1024) {
      setImageError('File too large. Max 50MB');
      return;
    }

    setImageFile(file);
    setImageError('');

    // Create preview URL
    const reader = new FileReader();
    reader.onload = (e) => {
      setImagePreviewUrl(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleImageFileSelect = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleImageUpload(file);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleImageUpload(file);
    }
  };

  const handleGenerateVideo = async () => {
    // Validate prompt
    if (!prompt.trim()) {
      setError('Please enter a video prompt');
      return;
    }

    if (prompt.length > modelConfig.maxPromptLength) {
      setError(`Prompt must be max ${modelConfig.maxPromptLength} characters`);
      return;
    }

    // Validate image for Sora 2
    if (selectedModel === 'sora-2' && !imageFile) {
      setError('Please upload an image for Sora 2');
      return;
    }

    setIsLoading(true);
    setError('');
    setSuccess(false);

    try {
      let imageUrl: string | undefined;

      // Upload image to FAL if Sora 2 is selected
      if (selectedModel === 'sora-2' && imageFile) {
        console.log('Uploading image to FAL...');
        imageUrl = await fal.storage.upload(imageFile);
        console.log('Image uploaded:', imageUrl);
      }

      // Generate video
      const response = await generateVideo({
        prompt,
        aspect_ratio: aspectRatio,
        resolution,
        duration: parseInt(duration),
        model: selectedModel,
        image_url: imageUrl,
      });

      if (response.success && response.data?.video_url) {
        setSuccess(true);
        onVideoGenerated(response.data.video_url, response.data.actual_prompt, selectedModel);
        setTimeout(() => {
          handleClose();
        }, 1500);
      } else {
        setError(response.message || 'Failed to generate video');
      }
    } catch (err) {
      console.error('Video generation error:', err);
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    setPrompt('');
    setAspectRatio('16:9');
    setResolution('720p');
    setDuration('5');
    setSelectedModel('wan-2.5');
    setImageFile(null);
    setImagePreviewUrl('');
    setImageError('');
    setError('');
    setSuccess(false);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <VideoIcon className="w-5 h-5 text-blue-600" />
            <h2 className="text-xl font-semibold">Generate Video</h2>
          </div>
          <button
            onClick={handleClose}
            className="text-gray-500 hover:text-gray-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          {/* Model Selector */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Video Generation Model
            </label>
            <div className="grid grid-cols-2 gap-3">
              {(Object.entries(VIDEO_MODELS) as [VideoModel, any][]).map(
                ([modelKey, config]) => (
                  <button
                    key={modelKey}
                    onClick={() => setSelectedModel(modelKey)}
                    disabled={isLoading || success}
                    className={`p-3 border rounded-lg text-left transition ${
                      selectedModel === modelKey
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    } ${isLoading || success ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    <div className="font-semibold">{config.name}</div>
                    <div className="text-xs text-gray-600">{config.description}</div>
                    <div className="text-xs text-gray-500 mt-1">
                      ${config.costPerVideo}/video • {config.estimatedTime}
                    </div>
                  </button>
                )
              )}
            </div>
          </div>

          {/* Image Upload for Sora 2 */}
          {selectedModel === 'sora-2' && (
            <div className="space-y-2 border-b pb-4">
              <label className="block text-sm font-medium text-red-600">
                Image Upload (Required for Sora 2)
              </label>
              <div
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                className="border-2 border-dashed rounded-lg p-4 text-center cursor-pointer hover:bg-gray-50 transition"
              >
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handleImageFileSelect}
                  className="hidden"
                  id="image-upload"
                  disabled={isLoading || success}
                />
                <label htmlFor="image-upload" className="cursor-pointer block">
                  <Upload className="w-6 h-6 mx-auto mb-2 text-gray-400" />
                  <p className="text-sm text-gray-600">
                    {imageFile
                      ? `Selected: ${imageFile.name}`
                      : 'Drag image here or click to browse'}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    PNG, JPG, or WebP (up to 50MB)
                  </p>
                </label>
              </div>

              {/* Image Error */}
              {imageError && (
                <p className="text-xs text-red-500">{imageError}</p>
              )}

              {/* Image Preview */}
              {imagePreviewUrl && (
                <div className="relative">
                  <img
                    src={imagePreviewUrl}
                    alt="Preview"
                    className="max-h-40 rounded border w-full object-cover"
                  />
                  <button
                    onClick={() => {
                      setImageFile(null);
                      setImagePreviewUrl('');
                    }}
                    disabled={isLoading || success}
                    className="absolute top-1 right-1 bg-red-500 text-white px-2 py-1 rounded text-xs hover:bg-red-600 transition"
                  >
                    Remove
                  </button>
                </div>
              )}

              <p className="text-xs text-gray-500">
                The image becomes the foundation. Your prompt describes the motion/animation.
              </p>
            </div>
          )}

          {/* Prompt Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Video Prompt
            </label>
            <textarea
              value={prompt}
              onChange={(e) =>
                setPrompt(e.target.value.slice(0, modelConfig.maxPromptLength))
              }
              placeholder={
                selectedModel === 'sora-2'
                  ? 'Describe the motion and transformation...'
                  : 'Describe the video you want to generate...'
              }
              disabled={isLoading || success}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed resize-none"
              rows={3}
            />
            <div className="mt-1 text-sm text-gray-500">
              {prompt.length}/{modelConfig.maxPromptLength} characters
            </div>
          </div>

          {/* Aspect Ratio */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Aspect Ratio
            </label>
            <select
              value={aspectRatio}
              onChange={(e) => setAspectRatio(e.target.value)}
              disabled={isLoading || success}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
            >
              {modelConfig.aspectRatios.map((ratio) => (
                <option key={ratio} value={ratio}>
                  {ratio === 'auto' ? 'auto (Auto-detect)' : ratio === '16:9' ? '16:9 (Widescreen)' : '9:16 (Portrait)'}
                </option>
              ))}
            </select>
          </div>

          {/* Resolution */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Resolution
            </label>
            <select
              value={resolution}
              onChange={(e) => setResolution(e.target.value)}
              disabled={isLoading || success || modelConfig.resolutions.length === 1}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
            >
              {modelConfig.resolutions.map((res) => (
                <option key={res} value={res}>
                  {res === 'auto' ? 'auto (Auto-detect)' : `${res} (${res === '480p' ? 'Fast, Low Cost' : res === '720p' ? 'Balanced' : 'High Quality'})`}
                </option>
              ))}
            </select>
            {modelConfig.resolutions.length === 1 && (
              <p className="mt-1 text-xs text-gray-500">
                {selectedModel === 'sora-2'
                  ? 'Sora 2 supports auto-detection or 720p'
                  : ''}
              </p>
            )}
          </div>

          {/* Duration */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Duration
            </label>
            <select
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              disabled={isLoading || success}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
            >
              {modelConfig.durations.map((dur) => (
                <option key={dur} value={String(dur)}>
                  {dur} seconds
                </option>
              ))}
            </select>
          </div>

          {/* Error Message */}
          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
              {error}
            </div>
          )}

          {/* Success Message */}
          {success && (
            <div className="p-3 bg-green-50 border border-green-200 rounded-lg text-green-700 text-sm flex items-center gap-2">
              <Check className="w-4 h-4" />
              Video generated! Adding to chat...
            </div>
          )}

          {/* Info Box */}
          <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg text-blue-700 text-sm">
            <p className="font-medium mb-1">Processing Time:</p>
            <p>
              {selectedModel === 'sora-2'
                ? 'Sora 2 videos typically take 2-5 minutes to generate. You can close this dialog and continue chatting.'
                : 'Videos typically take 1-3 minutes to generate. You can close this dialog and continue chatting.'}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="flex gap-3 p-6 border-t border-gray-200 bg-gray-50">
          <button
            onClick={handleClose}
            disabled={isLoading || success}
            className="flex-1 px-4 py-2 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Cancel
          </button>
          <button
            onClick={handleGenerateVideo}
            disabled={
              isLoading ||
              success ||
              !prompt.trim() ||
              (selectedModel === 'sora-2' && !imageFile)
            }
            className="flex-1 px-4 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <VideoIcon className="w-4 h-4" />
                Generate Video
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
