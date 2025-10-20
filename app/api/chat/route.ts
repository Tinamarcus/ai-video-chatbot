import { streamText } from 'ai';
import { openai } from '@ai-sdk/openai';

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

export async function POST(req: Request) {
    const { messages, model, webSearch } = await req.json();

    // Use OpenAI directly, with fallback to gpt-4o
    const modelToUse = webSearch ? 'gpt-4-turbo' : (model?.includes('openai') ? model.split('/')[1] : 'gpt-4o');

    // Convert messages to the correct format - they come from AI SDK React useChat hook
    const formattedMessages = (messages || []).map((msg: any) => ({
        role: msg.role,
        content: msg.content || msg.text || '',
    }));

    // System prompt for regular chat
    const systemPrompt = 'You are a helpful assistant that can answer questions and help with tasks. You have access to a video generation tool. When users ask about creating videos, let them know you can help generate videos using FAL AI, but they need to use the Video button in the chat interface.';

    const result = streamText({
        model: openai(modelToUse),
        messages: formattedMessages,
        system: systemPrompt,
        // Video generation is handled separately via /api/generate-video endpoint
    });

    return result.toUIMessageStreamResponse({
        sendSources: true,
        sendReasoning: true,
    });
}