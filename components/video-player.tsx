'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { DownloadIcon, PlayIcon, PauseIcon } from 'lucide-react';

interface VideoPlayerProps {
    videoUrl: string;
    title?: string;
    seed?: number;
    actualPrompt?: string;
    settings?: {
        resolution?: string;
        duration?: string;
        aspectRatio?: string;
        audioUrl?: string;
    };
}

export function VideoPlayer({
    videoUrl,
    title = "Generated Video",
    seed,
    actualPrompt,
    settings
}: VideoPlayerProps) {
    const [isPlaying, setIsPlaying] = useState(false);

    const handleDownload = () => {
        const link = document.createElement('a');
        link.href = videoUrl;
        link.download = `generated-video-${seed || Date.now()}.mp4`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <Card className="p-4 max-w-2xl">
            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-lg">{title}</h3>
                    <div className="flex gap-2">
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={handleDownload}
                        >
                            <DownloadIcon className="w-4 h-4 mr-2" />
                            Download
                        </Button>
                    </div>
                </div>

                <div className="relative rounded-lg overflow-hidden bg-black">
                    <video
                        src={videoUrl}
                        controls
                        className="w-full h-auto"
                        onPlay={() => setIsPlaying(true)}
                        onPause={() => setIsPlaying(false)}
                        poster="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTggNUwxOSAxMkw4IDE5VjVaIiBmaWxsPSJ3aGl0ZSIvPgo8L3N2Zz4K"
                    >
                        Your browser does not support the video tag.
                    </video>
                </div>

                {(settings || seed) && (
                    <div className="flex flex-wrap gap-2 text-sm text-muted-foreground">
                        {settings?.resolution && (
                            <span className="bg-secondary px-2 py-1 rounded">
                                {settings.resolution}
                            </span>
                        )}
                        {settings?.duration && (
                            <span className="bg-secondary px-2 py-1 rounded">
                                {settings.duration}s
                            </span>
                        )}
                        {settings?.aspectRatio && (
                            <span className="bg-secondary px-2 py-1 rounded">
                                {settings.aspectRatio}
                            </span>
                        )}
                        {settings?.audioUrl && (
                            <span className="bg-secondary px-2 py-1 rounded">
                                🎵 Audio
                            </span>
                        )}
                        {seed && (
                            <span className="bg-secondary px-2 py-1 rounded">
                                Seed: {seed}
                            </span>
                        )}
                    </div>
                )}

                {actualPrompt && actualPrompt !== title && (
                    <div className="text-sm">
                        <p className="font-medium text-muted-foreground mb-1">Enhanced Prompt:</p>
                        <p className="text-muted-foreground italic">{actualPrompt}</p>
                    </div>
                )}
            </div>
        </Card>
    );
}
