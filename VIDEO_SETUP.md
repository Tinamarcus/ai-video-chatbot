# Video Generation Setup Guide

Your chatbot now supports **WAN 2.5 text-to-video generation** using [fal.ai](https://fal.ai/models/fal-ai/wan-25-preview/text-to-video/api)!

## 🚀 Quick Setup

### 1. Get Your FAL API Key
1. Visit [fal.ai/dashboard](https://fal.ai/dashboard)
2. Sign up or log in
3. Create a new API key
4. Copy your key

### 2. Add Environment Variable
Add your FAL API key to `.env.local`:
```bash
FAL_KEY=your_fal_key_here
```

### 3. Restart Your Server
```bash
npm run dev
```

## 🎬 How to Use

### Video Mode Toggle
- Click the **"Video"** button in the chat interface to enable video generation mode
- When enabled, the AI will focus on creating videos from your prompts

### Example Prompts
Try these prompts to generate videos:

**Simple:**
```
Generate a video of a white dragon flying through clouds
```

**Detailed:**
```
Create a cinematic video of a majestic white dragon warrior standing in an ancient temple. The camera slowly circles around the warrior, highlighting the intricate armor details and glowing eyes. The lighting should be dramatic with golden rays streaming through stone pillars.
```

**With Specifications:**
```
Generate a 10-second 1080p video in 16:9 aspect ratio showing a peaceful forest scene with gentle wind moving through the trees
```

## ⚙️ Video Settings

The WAN 2.5 model supports:

- **Resolutions**: 480p, 720p, 1080p
- **Durations**: 5 or 10 seconds  
- **Aspect Ratios**: 16:9, 9:16, 1:1
- **Languages**: English and Chinese prompts
- **Processing Time**: 1-3 minutes (longer for 10s videos)

## 🛠️ Features

### Automatic Tool Calling
- The AI automatically detects when you want to generate videos
- Uses intelligent prompt enhancement for better results
- Handles all technical parameters automatically

### Video Display
- Videos appear directly in the chat
- Built-in video player with controls
- Download functionality
- Shows generation metadata (seed, resolution, etc.)

### Enhanced Prompts
- The model can automatically expand short prompts
- Shows both original and enhanced prompts
- Optimizes for cinematic quality

## 🎯 Tips for Best Results

### Prompt Writing
- Be descriptive about scenes, lighting, and camera movements
- Mention specific details like "close-up", "wide shot", "slow motion"
- Include mood and atmosphere descriptions
- Specify camera movements: "camera pans", "zooms in", "circles around"

### Good Examples:
✅ "A serene lake at sunset with gentle ripples, camera slowly pans across the water"
✅ "Close-up of raindrops falling on a window, soft focus background with city lights"
✅ "Time-lapse of clouds moving across a mountain landscape, dramatic lighting"

### Avoid:
❌ Single words like "dragon" or "forest"
❌ Very abstract concepts without visual elements
❌ Requests for copyrighted characters or content

## 🧪 Testing Your Setup

### Quick Test
Run the comprehensive test suite:
```bash
npm run test-video
```

This validates:
- ✅ Environment variables configured
- ✅ FAL client setup working  
- ✅ Tool schema validation passing
- ✅ API connection established
- ✅ Tool execution logic validated

### Full Integration Test
To test actual video generation (uses credits):
```bash
npm run test-video-full
```

## 🔧 Troubleshooting

### Common Issues

**"Invalid schema for function 'generateVideo'"**
- ✅ **COMPLETELY RESOLVED**: Schema validation error fixed permanently
- ✅ **Root Cause**: Parameter naming mismatch (camelCase vs snake_case)
- ✅ **Solution**: Changed tool schema parameters to match fal.ai API exactly
- ✅ **Implementation**: All parameters now use snake_case (aspect_ratio, negative_prompt, etc.)
- ✅ **Tested**: Full schema validation and API integration working
- ✅ **Compliance**: 100% alignment with [fal.ai WAN 2.5 API spec](https://fal.ai/models/fal-ai/wan-25-preview/text-to-video/api#schema)

**"Failed to generate video"**
- Check your FAL_KEY in `.env.local`
- Ensure you have credits in your fal.ai account
- Try a simpler prompt
- Run `npm run test-video` to diagnose

**Video not displaying**
- Check browser console for errors
- Ensure the video URL is accessible
- Try refreshing the page

**Long processing times**
- 10-second videos take longer than 5-second videos
- Higher resolutions increase processing time
- This is normal - videos typically take 1-3 minutes

### Getting Help
- Run `npm run test-video` for diagnostics
- Check the [fal.ai documentation](https://fal.ai/models/fal-ai/wan-25-preview/text-to-video/api)
- Review your API usage on the fal.ai dashboard
- Ensure your prompts are under 800 characters

## 💡 Next Steps

Consider adding:
- Batch video generation
- Video editing tools
- Custom aspect ratio controls
- Video-to-video transformation
- Audio integration with background music

Your chatbot is now a powerful video generation tool! 🎬✨
