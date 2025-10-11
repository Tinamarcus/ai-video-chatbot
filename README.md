# AI Chatbot with Video Generation

A modern AI chatbot built with Next.js, AI SDK Elements, and WAN 2.5 video generation capabilities.

## 🚀 Features

- **Modern Chat Interface**: Built with AI SDK Elements and shadcn/ui
- **Multiple AI Models**: GPT-4o, Deepseek R1 support via AI Gateway
- **Video Generation**: WAN 2.5 text-to-video integration via fal.ai
- **Web Search**: Perplexity integration for real-time information
- **File Attachments**: Support for document and image uploads
- **Streaming Responses**: Real-time AI responses with progress indicators
- **Tool Calling**: Extensible architecture for adding new capabilities

## 🛠️ Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **AI Integration**: AI SDK 5, AI Gateway
- **UI Components**: AI Elements, shadcn/ui, Radix UI
- **Styling**: Tailwind CSS
- **Video Generation**: fal.ai WAN 2.5 API
- **Icons**: Lucide React

## 📋 Prerequisites

- Node.js 18 or later
- AI Gateway API key ([get here](https://gateway.ai.dev))
- FAL API key ([get here](https://fal.ai/dashboard))

## 🚀 Quick Start

### 1. Clone and Install

```bash
git clone https://github.com/Tinamarcus/chatbot.git
cd chatbot
npm install
```

### 2. Environment Setup

Create `.env.local` in the root directory:

```bash
# AI Gateway API Key - Get from https://gateway.ai.dev
AI_GATEWAY_API_KEY=your_ai_gateway_key_here

# FAL AI Key for video generation - Get from https://fal.ai/dashboard
FAL_KEY=your_fal_key_here

# Optional: Direct provider keys
# OPENAI_API_KEY=your_openai_key
# DEEPSEEK_API_KEY=your_deepseek_key
```

### 3. Run Development Server

```bash
npm run dev
```

Visit `http://localhost:3000` to start chatting!

## 🎬 Video Generation

### How to Use

1. **Enable Video Mode**: Click the "Video" button in the chat interface
2. **Send Video Request**: Try prompts like:
   - "Generate a video of a dragon flying through clouds"
   - "Create a cinematic video of ocean waves at sunset"
   - "Make a 10-second video of a peaceful forest scene"

### Video Settings

- **Resolutions**: 480p, 720p, 1080p
- **Durations**: 5 or 10 seconds
- **Aspect Ratios**: 16:9, 9:16, 1:1
- **Processing Time**: 1-3 minutes per video

## 🧪 Testing

### Basic Functionality Test
```bash
npm run test-video
```

### Full Video Generation Test (uses credits)
```bash
npm run test-video-full
```

## 🔧 Current Status

### ✅ Working Features
- Basic chat functionality
- AI Gateway integration
- Model selection (GPT-4o, Deepseek R1)
- Web search with Perplexity
- File attachments
- Streaming responses
- Copy/retry actions

### 🚧 In Progress
- Video generation tool schema debugging
- Tool calling integration with AI Gateway

### 📋 Known Issues
- Schema validation error: `Invalid schema for function 'generateVideo'`
- Working on AI SDK tool schema compatibility

## 🛠️ Development

### Project Structure
```
ai-chatbot/
├── app/
│   ├── api/chat/route.ts      # Chat API endpoint
│   ├── page.tsx               # Main chat interface
│   └── layout.tsx             # App layout
├── components/
│   ├── ai-elements/           # AI SDK Elements components
│   ├── ui/                    # shadcn/ui components
│   └── video-player.tsx       # Video display component
├── lib/
│   ├── utils.ts               # Utility functions
│   └── video-tools.ts         # Video generation tools
└── VIDEO_SETUP.md             # Detailed video setup guide
```

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run test-video` - Test video integration
- `npm run test-video-full` - Full video generation test

## 📚 Documentation

- [Video Setup Guide](./VIDEO_SETUP.md) - Comprehensive video generation setup
- [AI SDK Elements](https://ai-sdk.dev/elements) - Official documentation
- [fal.ai WAN 2.5](https://fal.ai/models/fal-ai/wan-25-preview/text-to-video/api) - Video API docs

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the MIT License.

## 🆘 Support

If you encounter issues:

1. Check the [Video Setup Guide](./VIDEO_SETUP.md)
2. Run `npm run test-video` for diagnostics
3. Verify your API keys are correctly set
4. Check the terminal logs for detailed error information

---

**Built with ❤️ using AI SDK Elements and modern web technologies**