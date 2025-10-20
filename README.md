# 🎥 AI Video Chatbot

A modern AI chatbot built with **Next.js**, **OpenAI GPT-4o**, and **FAL AI WAN 2.5** video generation. Chat with AI and generate stunning videos from text prompts in real-time.

![AI Chatbot Banner](https://img.shields.io/badge/Next.js-15.5-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![FAL AI](https://img.shields.io/badge/FAL%20AI-WAN%202.5-purple)

---

## ✨ Features

### 💬 **Chat Interface**
- Real-time streaming responses from OpenAI GPT-4o
- Modern UI built with React, shadcn/ui, and Radix UI
- File attachments (documents, images)
- Copy and retry message actions
- Responsive design

### 🎬 **Video Generation**
- Text-to-video generation with WAN 2.5 model
- Customizable settings:
  - **Aspect Ratios**: 16:9, 9:16, 1:1
  - **Resolutions**: 480p, 720p, 1080p
  - **Durations**: 5 or 10 seconds
- Embedded video player with controls
- Download generated videos
- Processing time: 1-3 minutes per video

### 🔧 **Developer Friendly**
- TypeScript for type safety
- Modular component architecture
- Clean API design
- Comprehensive error handling
- Production-ready deployment

---

## 📊 Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    AI Video Chatbot                      │
└─────────────────────────────────────────────────────────┘
                              │
        ┌─────────────────────┼─────────────────────┐
        │                     │                     │
    ┌───▼────┐          ┌────▼────┐         ┌─────▼──┐
    │  Chat  │          │  Video  │         │ Modal  │
    │  UI    │          │ Display │         │ Form   │
    └───┬────┘          └────┬────┘         └─────┬──┘
        │                    │                    │
        └────────────────────┼────────────────────┘
                             │
                 ┌───────────┴────────────┐
                 │                        │
            ┌────▼───────┐          ┌────▼──────┐
            │  OpenAI    │          │   FAL AI  │
            │  GPT-4o    │          │  WAN 2.5  │
            │   API      │          │   API     │
            └────────────┘          └───────────┘
```

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** 18+
- **OpenAI API Key** - [Get here](https://platform.openai.com/api-keys)
- **FAL AI Key** - [Get here](https://fal.ai/dashboard)

### 1️⃣ Clone Repository

```bash
git clone https://github.com/Tinamarcus/ai-video-chatbot.git
cd ai-video-chatbot
npm install
```

### 2️⃣ Environment Setup

Create `.env.local` in the root directory:

```env
# Required: OpenAI API Key
OPENAI_API_KEY=sk-proj-xxxxxxxxxxxxxxxxxxxxxx

# Required: FAL AI Key for video generation
FAL_KEY=xxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxxxx
```

### 3️⃣ Run Development Server

```bash
npm run dev
```

Visit **http://localhost:3001** in your browser 🎉

---

## 💡 How to Use

### Chat Mode
1. Type a message in the chat input
2. Press Enter or click Send
3. Get instant streaming responses from GPT-4o

### Video Generation Mode

```
┌──────────────────────────────────────────┐
│  1. Click "Generate Video" Button        │
└─────────────────┬──────────────────────┘
                  ▼
┌──────────────────────────────────────────┐
│  2. Modal Opens - Enter Video Prompt     │
│     - Max 800 characters                 │
│     - AI will enhance your prompt        │
└─────────────────┬──────────────────────┘
                  ▼
┌──────────────────────────────────────────┐
│  3. Select Video Settings                │
│     ✓ Aspect Ratio (16:9, 9:16, 1:1)   │
│     ✓ Resolution (480p, 720p, 1080p)   │
│     ✓ Duration (5 or 10 seconds)        │
└─────────────────┬──────────────────────┘
                  ▼
┌──────────────────────────────────────────┐
│  4. Click "Generate Video"               │
│     - Processing... (1-3 minutes)        │
└─────────────────┬──────────────────────┘
                  ▼
┌──────────────────────────────────────────┐
│  5. Video Ready!                         │
│     ✓ Play in embedded player            │
│     ✓ Download to your computer          │
│     ✓ Open in new tab                    │
└──────────────────────────────────────────┘
```

### Example Prompts

**Scenic Videos:**
- "A serene lake at sunset with golden light reflecting on calm water"
- "Majestic eagle soaring over snowy mountains at sunrise"
- "Ocean waves crashing on rocky beach at golden hour"

**Cinematic Videos:**
- "Close-up of raindrops on window glass with blurred city lights"
- "Northern lights dancing across night sky over mountain landscape"
- "Time-lapse of clouds moving over dramatic mountain peaks"

---

## 🛠️ Tech Stack

| Category | Technology |
|----------|------------|
| **Frontend** | Next.js 15.5, React 19, TypeScript 5 |
| **UI Framework** | shadcn/ui, Radix UI, Tailwind CSS 4 |
| **AI/LLM** | OpenAI GPT-4o, AI SDK 5 |
| **Video Generation** | FAL AI WAN 2.5 model |
| **Icons** | Lucide React |
| **HTTP Client** | Fetch API |

---

## 📁 Project Structure

```
ai-video-chatbot/
├── app/
│   ├── api/
│   │   ├── chat/
│   │   │   └── route.ts           # Chat API endpoint (OpenAI)
│   │   └── generate-video/
│   │       └── route.ts           # Video generation endpoint (FAL AI)
│   ├── page.tsx                   # Main chat interface
│   ├── layout.tsx                 # Root layout
│   └── globals.css                # Global styles
│
├── components/
│   ├── ai-elements/               # AI SDK chat components
│   │   ├── conversation.tsx
│   │   ├── message.tsx
│   │   ├── response.tsx
│   │   ├── prompt-input.tsx
│   │   └── [20+ more components]
│   ├── ui/                        # shadcn/ui components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   └── [more components]
│   ├── video-generation-modal.tsx # Video generator form
│   └── video-display.tsx          # Video player component
│
├── lib/
│   ├── utils.ts                   # Utility functions
│   └── video-tools.ts             # Video generation utilities
│
├── public/                        # Static assets
├── .env.local                     # Environment variables
├── package.json
├── tsconfig.json
├── next.config.ts
└── README.md
```

---

## 📝 API Endpoints

### Chat Endpoint
```bash
POST /api/chat

Request:
{
  "messages": [{"role": "user", "content": "Hello"}],
  "model": "openai/gpt-4o"
}

Response:
Streaming text response with Server-Sent Events
```

### Video Generation Endpoint
```bash
POST /api/generate-video

Request:
{
  "prompt": "A beautiful sunset",
  "aspect_ratio": "16:9",
  "resolution": "1080p",
  "duration": "5"
}

Response:
{
  "success": true,
  "data": {
    "video_url": "https://v3b.fal.media/files/...",
    "seed": 1234567890,
    "actual_prompt": "Enhanced prompt by FAL AI...",
    "message": "Successfully generated video"
  }
}
```

---

## 📦 Available Scripts

```bash
# Start development server (http://localhost:3001)
npm run dev

# Build for production
npm run build

# Start production server
npm run start

# Run tests
npm test
```

---

## ✅ Features Status

| Feature | Status | Details |
|---------|--------|---------|
| Chat Interface | ✅ Complete | Real-time streaming with OpenAI |
| Video Generation | ✅ Complete | FAL AI WAN 2.5 integration |
| Video Modal | ✅ Complete | Form validation, settings |
| Video Player | ✅ Complete | Embedded player with controls |
| Download Video | ✅ Complete | Direct download to device |
| File Attachments | ✅ Ready | Support for docs and images |
| Responsive Design | ✅ Complete | Mobile-friendly interface |
| Error Handling | ✅ Complete | Graceful error messages |
| Production Ready | ✅ Complete | Fully tested and optimized |

---

## 🎥 Video Generation Pricing

Pricing is based on resolution and duration:

| Resolution | 5 seconds | 10 seconds |
|------------|-----------|------------|
| **480p** | $0.25 | $0.50 |
| **720p** | $0.50 | $1.00 |
| **1080p** | $0.75 | $1.50 |

*Approximate costs based on FAL AI pricing ($0.05-0.15 per second)*

---

## 🐛 Troubleshooting

### "Invalid API Key" Error
- Verify your `OPENAI_API_KEY` in `.env.local`
- Check that the key is active on OpenAI dashboard
- Ensure no extra spaces or quotes around the key

### "Video generation failed"
- Check your `FAL_KEY` is correct
- Verify you have credits in your FAL account
- Simplify your prompt and try again
- Check FAL dashboard for quota limits

### "Port 3000 is already in use"
- The app will automatically use port 3001
- Or kill the process: `lsof -ti:3000 | xargs kill`

### Slow video generation
- This is normal! Videos take 1-3 minutes to generate
- Processing time varies by resolution and duration
- You can close the modal and continue chatting

---

## 📚 Documentation

- **[Video Setup Guide](./VIDEO_SETUP.md)** - Detailed video generation guide
- **[UI Integration Guide](./UI_INTEGRATION_COMPLETE.md)** - Frontend components
- **[Development Review](./DEVELOPMENT_REVIEW.md)** - Architecture overview
- **[OpenAI Docs](https://platform.openai.com/docs)** - API reference
- **[FAL AI Docs](https://fal.ai/docs)** - Video model documentation

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** your changes (`git commit -m 'Add amazing feature'`)
4. **Push** to the branch (`git push origin feature/amazing-feature`)
5. **Open** a Pull Request

---

## 📄 License

This project is open source and available under the **MIT License**.

---

## 🆘 Support & Issues

Need help? Check these resources:

1. **Read the Documentation** - Check `VIDEO_SETUP.md` and guides
2. **Check the Logs** - Terminal logs often contain helpful error messages
3. **Verify API Keys** - Most issues stem from missing/invalid credentials
4. **Test in Isolation** - Try the chat without video, or video without chat

---

## 🎉 What You Get

✅ **Production-Ready Chatbot** - Deploy immediately
✅ **Video Generation** - Generate professional videos from text
✅ **Modern UI** - Beautiful, responsive interface
✅ **Type Safe** - Full TypeScript support
✅ **Well Documented** - Clear guides and examples
✅ **Scalable** - Ready for production use

---

## 🚀 Deployment

### Vercel (Recommended)
```bash
# Connect your GitHub repo to Vercel
# Add environment variables in Vercel dashboard
# Deploy with one click
```

### Docker
```bash
docker build -t ai-chatbot .
docker run -p 3000:3000 ai-chatbot
```

### Self-Hosted
```bash
npm run build
npm run start
```

---

## 📊 Performance

- **Chat Response Time**: < 2 seconds for initial response
- **Video Generation**: 1-3 minutes (FAL AI processing)
- **Video File Size**: 10-50 MB depending on resolution
- **Memory Usage**: ~150 MB at baseline

---

## 🔐 Security

- ✅ API keys stored in environment variables (never committed)
- ✅ No sensitive data in client-side code
- ✅ Server-side video processing
- ✅ Input validation on all endpoints
- ✅ Error messages don't leak sensitive info

---

**Made with ❤️ by Tina Marcus**

[⭐ Star us on GitHub!](https://github.com/Tinamarcus/ai-video-chatbot)

---

### Quick Links
- 🌐 [Website](#)
- 📧 [Email](#)
- 🐦 [Twitter](#)
- 💼 [LinkedIn](#)
