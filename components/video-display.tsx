'use client';

import { useState } from 'react';
import { Download, Play, Star } from 'lucide-react';
import { VIDEO_MODELS } from '@/lib/video-models';

interface VideoDisplayProps {
  videoUrl: string;
  prompt: string;
  model?: "wan-2.5" | "sora-2";
}

export function VideoDisplay({ videoUrl, prompt, model = "wan-2.5" }: VideoDisplayProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const modelConfig = VIDEO_MODELS[model];

  return (
    <div className="bg-gray-900 rounded-lg overflow-hidden shadow-lg border border-gray-700 max-w-2xl">
      {/* Video Container */}
      <div className="relative bg-black aspect-video flex items-center justify-center group">
        <video
          src={videoUrl}
          controls
          className="w-full h-full"
          autoPlay
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        >
          Your browser does not support the video tag.
        </video>
      </div>

      {/* Info Section */}
      <div className="bg-gray-800 p-4 space-y-3">
        {/* Model Badge */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-block px-2 py-1 bg-blue-600 text-white text-xs font-semibold rounded">
              {modelConfig.name}
            </span>
            {model === "sora-2" && (
              <span className="flex items-center gap-1 text-yellow-400">
                <Star className="w-3 h-3 fill-current" />
                Premium
              </span>
            )}
          </div>
          <span className="text-xs text-gray-400">${modelConfig.costPerVideo}/video</span>
        </div>

        {/* Prompt */}
        <div>
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">
            Prompt
          </p>
          <p className="text-sm text-gray-200 line-clamp-2">{prompt}</p>
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-2 border-t border-gray-700">
          <a
            href={videoUrl}
            download
            className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded font-medium transition-colors text-sm"
          >
            <Download className="w-4 h-4" />
            Download
          </a>
          <button
            onClick={() => window.open(videoUrl, '_blank')}
            className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded font-medium transition-colors text-sm"
          >
            <Play className="w-4 h-4" />
            Open
          </button>
        </div>
      </div>
    </div>
  );
}
