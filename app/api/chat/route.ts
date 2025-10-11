import { streamText, UIMessage, convertToModelMessages } from 'ai';
import { videoTools } from '@/lib/video-tools';

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

export async function POST(req: Request) {
    const { messages, model, webSearch, videoMode } = await req.json();

    const result = streamText({
        model: webSearch ? 'perplexity/sonar' : (model || 'openai/gpt-4o'),
        messages: convertToModelMessages(messages),
        system: videoMode
            ? 'You are a video generation assistant. When users ask for videos, use the generateVideo tool with detailed, cinematic prompts. Always include specific visual details, camera movements, and scene descriptions.'
            : 'You are a helpful assistant that can answer questions and help with tasks. When users ask for video generation, use the generateVideo tool with detailed prompts.',
        tools: videoTools,
        maxToolRoundtrips: 5,
    });

    return result.toUIMessageStreamResponse({
        sendSources: true,
        sendReasoning: true,
    });
}