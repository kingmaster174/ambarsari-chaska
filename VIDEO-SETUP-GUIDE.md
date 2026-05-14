# Complete Step-by-Step Guide: Adding Video Backgrounds to Ambarsari Chaska Website

## Overview

This guide explains how to:
1. Generate AI videos for each page background
2. Convert videos to optimized web formats
3. Add video backgrounds to each page
4. Optionally use Remotion for interactive animations

---

## Part 1: Generate Videos Using AI Tools

### Step 1.1: Choose Your Video Generation Tool

| Tool | Best For | Cost | Quality |
|------|----------|------|---------|
| **Runway Gen-3** | Cinematic, film-quality | Paid | ⭐⭐⭐⭐⭐ |
| **Sora (OpenAI)** | Realistic, diverse scenes | Paid | ⭐⭐⭐⭐⭐ |
| **Kling** | Realistic human motion | Paid | ⭐⭐⭐⭐ |
| **LTX Video** | Fast generation | Free tier | ⭐⭐⭐ |
| **ElevenLabs Veo 3.1** | Food, consistent style | Paid | ⭐⭐⭐⭐⭐ |
| **Dream Machine (Luma)** | Cinematic quality | Free tier | ⭐⭐⭐⭐ |

### Step 1.2: Generate Videos

#### For ElevenLabs (Recommended for Food)

1. Go to https://elevenlabs.io
2. Sign up / Log in
3. Navigate to **Video Generation**
4. Select **Image to Video** (upload your start frame)
5. Or select **Text to Video** (paste prompt from VIDEO-PROMPTS.md)
6. Settings:
   - Model: Veo 3.1
   - Aspect Ratio: 16:9
   - Resolution: 1080p
   - Duration: 6-10 seconds
7. Click **Generate**
8. Wait for processing (1-5 minutes)
9. Download the MP4

#### For Runway

1. Go to https://runwayml.com
2. Sign up / Log in
3. Navigate to **Generate Video**
4. Choose **Gen-3 Alpha**
5. Paste prompt
6. Settings:
   - Aspect Ratio: 16:9
   - Duration: 5-10 seconds
7. Click **Generate**
8. Download MP4

#### For Sora (OpenAI)

1. Go to https://sora.com (if you have access)
2. Paste prompt
3. Settings:
   - Resolution: 1080p
   - Duration: 10 seconds
4. Generate and download

---

## Part 2: Convert and Optimize Videos

### Step 2.1: Install FFmpeg

FFmpeg is required for video optimization.

**Windows:**
```powershell
# Using winget
winget install ffmpeg

# Or download from https://ffmpeg.org/download.html
```

**Verify installation:**
```bash
ffmpeg -version
```

### Step 2.2: Optimize Videos for Web

```bash
# Basic optimization (reduces file size significantly)
ffmpeg -i input.mp4 -vf "scale=1920:1080" -c:v libx264 -preset medium -crf 23 -c:a aac -b:a 128k -movflags +faststart output.mp4

# High quality (larger file)
ffmpeg -i input.mp4 -vf "scale=1920:1080" -c:v libx264 -preset slow -crf 18 -c:a aac -b:a 192k output.mp4

# Mobile optimized (smaller file)
ffmpeg -i input.mp4 -vf "scale=1280:720" -c:v libx264 -preset fast -crf 25 -c:a aac -b:a 96k output.mp4
```

### Step 2.3: Create Video Loop Versions

```bash
# Create a seamless loop by concatenating the video with itself
ffmpeg -i input.mp4 -filter_complex "concat=n=3:v=1:a=1" -c:v libx264 -preset fast -crf 23 loop_output.mp4
```

---

## Part 3: Add Videos to Website

### Step 3.1: Organize Video Files

```
chaska/
├── public/
│   └── videos/
│       ├── menu-bg.mp4          (Menu page background)
│       ├── services-bg.mp4      (Services page background)
│       ├── about-bg.mp4          (About page background)
│       ├── gallery-bg.mp4        (Gallery page background)
│       └── contact-bg.mp4        (Contact page background)
```

### Step 3.2: Create Video Background Component

Create `src/components/VideoBackground.tsx`:

```tsx
"use client"

import { useRef, useEffect } from "react"

interface VideoBackgroundProps {
  src: string
  alt?: string
  overlayOpacity?: number
  className?: string
}

export function VideoBackground({
  src,
  overlayOpacity = 0.7,
  className = "",
}: VideoBackgroundProps) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        // Autoplay blocked - will show first frame
      })
    }
  }, [])

  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`}>
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src={src} type="video/mp4" />
      </video>
      <div
        className="absolute inset-0 bg-black"
        style={{ opacity: overlayOpacity }}
      />
    </div>
  )
}
```

### Step 3.3: Add Video to Menu Page

Edit `src/app/menu/page.tsx`:

```tsx
"use client"

import { VideoBackground } from "@/components/VideoBackground"
import { Card, CardContent, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronRight } from "lucide-react"
import Link from "next/link"

// ... menuItems array stays the same ...

export default function MenuPage() {
  return (
    <div className="min-h-screen bg-black">
      {/* Hero with Video Background */}
      <section className="relative pt-48 md:pt-56 lg:pt-64 pb-20 px-8 md:px-16 lg:px-24">
        <VideoBackground
          src="/videos/menu-bg.mp4"
          overlayOpacity={0.75}
        />
        <div className="relative z-10 max-w-7xl mx-auto text-center">
          <p className="font-display text-sm uppercase tracking-widest text-[#FFC000] mb-6">
            Our Menu
          </p>
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl uppercase text-white mb-8 leading-[0.95]">
            Taste the<br />
            <span className="text-[#FFC000]">Authentic</span>
          </h1>
          <p className="text-[#8A8A8A] text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Fresh vegetarian street food prepared with love and served with pride.
            Every dish tells a story of tradition and innovation.
          </p>
        </div>
      </section>

      {/* Rest of page stays the same */}
      {/* ... */}
    </div>
  )
}
```

### Step 3.4: Add Video to Other Pages

Follow the same pattern for:
- `/services/page.tsx` → `src="/videos/services-bg.mp4"`
- `/about/page.tsx` → `src="/videos/about-bg.mp4"`
- `/gallery/page.tsx` → `src="/videos/gallery-bg.mp4"`
- `/contact/page.tsx` → `src="/videos/contact-bg.mp4"`

---

## Part 4: Remotion Integration (Optional - For Interactive Animations)

### Step 4.1: Set Up Remotion Project Structure

```bash
cd chaska
mkdir -p src/remotion/compositions
mkdir -p src/remotion/components
```

### Step 4.2: Create Your First Composition

Create `src/remotion/compositions/KulhadPizza.tsx`:

```tsx
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
} from "remotion"

export const KulhadPizza: React.FC = () => {
  const frame = useCurrentFrame()
  const { fps, width, height } = useVideoConfig()

  // Animation values
  const scale = interpolate(frame, [0, 30], [1.2, 1])
  const rotation = interpolate(frame, [0, 60], [0, 5])

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#000000",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          transform: `scale(${scale}) rotate(${rotation}deg)`,
          width: width * 0.6,
          height: height * 0.6,
          backgroundColor: "#FFC000",
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 48,
          color: "#000",
          fontFamily: "system-ui",
        }}
      >
        Kulhad Pizza
      </div>
    </AbsoluteFill>
  )
}
```

### Step 4.3: Use Remotion Player in a Component

Create `src/components/RemotionPlayer.tsx`:

```tsx
"use client"

import { Player, PlayerRef } from "@remotion/player"
import { useRef } from "react"
import { KulhadPizza } from "@/remotion/compositions/KulhadPizza"

export function RemotionPlayer() {
  const playerRef = useRef<PlayerRef>(null)

  return (
    <div style={{ width: "100%", aspectRatio: "16/9" }}>
      <Player
        ref={playerRef}
        compositionWidth={1920}
        compositionHeight={1080}
        fps={30}
        durationInFrames={180}
        controls={false}
        loop={true}
        autoPlay={true}
        render={<KulhadPizza />}
        style={{
          width: "100%",
          height: "100%",
        }}
      />
    </div>
  )
}
```

### Step 4.4: Add Remotion Player to Page

```tsx
"use client"

import { RemotionPlayer } from "@/components/RemotionPlayer"
import { VideoBackground } from "@/components/VideoBackground"

export default function HomePage() {
  return (
    <div>
      <section className="relative h-screen">
        {/* Use VideoBackground OR RemotionPlayer */}
        <VideoBackground src="/videos/home-hero.mp4" />
        {/* Or for scroll-linked: <RemotionPlayer /> */}
      </section>
    </div>
  )
}
```

---

## Part 5: Testing and Deployment

### Step 5.1: Local Testing

```bash
npm run dev
```

Open http://localhost:3000 and verify:
- [ ] Videos autoplay and loop
- [ ] Videos are visible behind content
- [ ] Text is readable over videos
- [ ] No console errors
- [ ] Performance is smooth

### Step 5.2: Mobile Testing

1. Test on real mobile device or Chrome DevTools mobile view
2. Verify videos don't cause performance issues
3. Check that autoplay works on mobile (muted is required)

### Step 5.3: Production Deployment

```bash
npm run build
npm run start
```

Or deploy to Vercel:
```bash
vercel deploy
```

---

## Troubleshooting

### Videos Not Playing

1. **Check file path**: Ensure video is in `/public/videos/`
2. **Check format**: Must be MP4 with H.264 codec
3. **Check browser support**: Videos must be muted for autoplay

### Performance Issues

1. **Reduce video size**: Use 720p instead of 1080p
2. **Compress more**: Increase CRF value (25-28)
3. **Use poster image**: Add `poster="/images/video-poster.jpg"`

### Mobile Autoplay Not Working

Mobile browsers require:
- `muted` attribute
- `playsInline` attribute
- `autoPlay` attribute

```tsx
<video
  autoPlay
  muted
  playsInline
  loop
  ...
/>
```

---

## File Checklist

- [ ] `VIDEO-PROMPTS.md` - Saved prompts for all pages
- [ ] `ANIMATION-PLAN.md` - Animation strategy document
- [ ] `/public/videos/` - All video files
- [ ] `VideoBackground.tsx` - Reusable video component
- [ ] `/src/remotion/` - Remotion compositions (optional)

---

## Next Steps After Video Generation

1. Generate videos using prompts in VIDEO-PROMPTS.md
2. Optimize videos with FFmpeg
3. Place in `/public/videos/`
4. Add VideoBackground component to pages
5. Test locally
6. Deploy to Vercel
