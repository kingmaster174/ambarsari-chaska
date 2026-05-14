"use client"

import { useEffect, useRef, useState, useCallback } from "react"

const TOTAL_FRAMES = 229 // Total frames available (half of 458 to prevent reverse video playback)

// Text overlay sections with scroll visibility ranges
type OverlayPosition = "bottom-left" | "top-right" | "center"

interface TextOverlay {
  id: number
  label: string
  headline: string
  subtext: string
  start: number
  end: number
  position: OverlayPosition
}

const textOverlays: TextOverlay[] = [
  {
    id: 1,
    label: "AMBARSARI CHASKA",
    headline: "Street Food,\nElevated.",
    subtext: "Birmingham's Premier Vegetarian Street Food.",
    start: 0,
    end: 0.22,
    position: "bottom-left",
  },
  {
    id: 2,
    label: "THE CRAFT",
    headline: "Fresh.\nAuthentic.\nUnforgettable.",
    subtext: "Handmade with passion, served with pride.",
    start: 0.30,
    end: 0.55,
    position: "top-right",
  },
  {
    id: 3,
    label: "THE EXPERIENCE",
    headline: "Crafted.\nNot Made.",
    subtext: "Every dish tells a story of tradition.",
    start: 0.60,
    end: 0.78,
    position: "bottom-left",
  },
  {
    id: 4,
    label: "YOUR EVENT AWAITS",
    headline: "Taste the\nTradition.",
    subtext: "Book us for your next unforgettable event.",
    start: 0.84,
    end: 1.0,
    position: "top-right",
  },
]

function getTextOpacity(progress: number, start: number, end: number): number {
  const fadeRange = (end - start) * 0.15
  const holdStart = start + fadeRange
  const holdEnd = end - fadeRange

  if (progress < start || progress > end) return 0
  if (progress >= holdStart && progress <= holdEnd) return 1
  if (progress < holdStart) {
    return (progress - start) / fadeRange
  }
  return 1 - (progress - holdEnd) / fadeRange
}

function getPositionClasses(position: string): string {
  switch (position) {
    case "bottom-left":
      return "left-[10%] bottom-[18%] text-left items-start"
    case "top-right":
      return "right-[8%] top-[22%] text-right items-end"
    case "center":
      return "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center items-center"
    default:
      return "left-[10%] bottom-[18%] text-left items-start"
  }
}

export function ScrollCanvas() {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [currentFrame, setCurrentFrame] = useState(1)
  const [images, setImages] = useState<HTMLImageElement[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [scrollProgress, setScrollProgress] = useState(0)

  // Preload all frames
  useEffect(() => {
    const loadImage = (index: number): Promise<HTMLImageElement> => {
      return new Promise((resolve) => {
        const img = new window.Image()
        const frameNum = String(index).padStart(4, "0")
        img.src = `/frames/frame_${frameNum}.png`
        img.onload = () => resolve(img)
        img.onerror = () => resolve(img)
      })
    }

    Promise.all(
      Array.from({ length: TOTAL_FRAMES }, (_, i) => loadImage(i + 1))
    )
      .then((imgs) => {
        setImages(imgs)
        setIsLoading(false)
      })
      .catch(() => {
        setIsLoading(false)
      })
  }, [])

  // Draw frame helper with CONTAIN scaling (show full video, not cropped)
  const drawFrame = useCallback(() => {
    if (!canvasRef.current || images.length === 0 || isLoading) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const frameIndex = Math.min(currentFrame - 1, images.length - 1)
    const img = images[frameIndex]
    if (!img || !img.width) return

    const dpr = window.devicePixelRatio || 1
    const displayWidth = window.innerWidth
    const displayHeight = window.innerHeight

    canvas.width = displayWidth * dpr
    canvas.height = displayHeight * dpr
    canvas.style.width = `${displayWidth}px`
    canvas.style.height = `${displayHeight}px`
    ctx.scale(dpr, dpr)

    const imgRatio = img.width / img.height
    const canvasRatio = displayWidth / displayHeight

    // Calculate dimensions to fit ENTIRE image within canvas (CONTAIN, not COVER)
    let drawWidth: number
    let drawHeight: number
    let offsetX: number
    let offsetY: number

    if (imgRatio > canvasRatio) {
      // Image is wider than canvas - fit to width
      drawWidth = displayWidth
      drawHeight = drawWidth / imgRatio
      offsetX = (displayWidth - drawWidth) / 2
      offsetY = (displayHeight - drawHeight) / 2
    } else {
      // Image is taller than canvas - fit to height
      drawHeight = displayHeight
      drawWidth = drawHeight * imgRatio
      offsetX = (displayWidth - drawWidth) / 2
      offsetY = (displayHeight - drawHeight) / 2
    }

    // Apply zoom effect: zoom out at start (scale down), zoom in during scroll
    // At progress 0: scale 1.15 (zoomed out / smaller)
    // At progress 1: scale 1.0 (normal)
    const zoomScale = 1.15 - (scrollProgress * 0.15) // 1.15 -> 1.0

    ctx.clearRect(0, 0, displayWidth, displayHeight)

    // Save context, apply zoom transform, draw, restore
    ctx.save()
    ctx.translate(displayWidth / 2, displayHeight / 2)
    ctx.scale(zoomScale, zoomScale)
    ctx.translate(-displayWidth / 2, -displayHeight / 2)
    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight)
    ctx.restore()
  }, [currentFrame, images, isLoading, scrollProgress])

  // Handle scroll and draw frame
  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current || isLoading || images.length === 0) return

      const rect = containerRef.current.getBoundingClientRect()
      const scrollHeight = containerRef.current.offsetHeight - window.innerHeight
      const scrollTop = -rect.top

      const progress = Math.max(0, Math.min(1, scrollTop / scrollHeight))
      setScrollProgress(progress)

      const frameIndex = Math.min(
        TOTAL_FRAMES - 1,
        Math.floor(progress * TOTAL_FRAMES)
      )
      setCurrentFrame(frameIndex + 1)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll()

    return () => window.removeEventListener("scroll", handleScroll)
  }, [isLoading, images.length])

  // Draw current frame to canvas
  useEffect(() => {
    drawFrame()
  }, [drawFrame])

  // Handle window resize
  useEffect(() => {
    const handleResize = () => {
      drawFrame()
    }

    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [drawFrame])

  if (isLoading) {
    return (
      <div className="w-full bg-black flex items-center justify-center" style={{ height: "100vh" }}>
        <p className="font-display text-sm uppercase tracking-widest text-[#7D7D7D]">
          Preparing Experience...
        </p>
      </div>
    )
  }

  return (
    <div ref={containerRef} className="h-[1000vh] relative">
      {/* Sticky canvas container - pins during scroll, then naturally scrolls away */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Canvas with dark background */}
        <div className="absolute inset-0 bg-black flex items-center justify-center">
          <canvas
            ref={canvasRef}
            className="w-full h-full block"
          />
        </div>

        {/* Dark gradient overlay for text readability */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `linear-gradient(180deg, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.1) 25%, rgba(0,0,0,0.1) 75%, rgba(0,0,0,0.6) 100%)`,
          }}
        />

        {/* Text Overlays */}
        {textOverlays.map((overlay) => {
          const opacity = getTextOpacity(scrollProgress, overlay.start, overlay.end)
          if (opacity <= 0.01) return null

          const positionClasses = getPositionClasses(overlay.position)

          return (
            <div
              key={overlay.id}
              className={`absolute flex flex-col ${positionClasses} max-w-[80vw] md:max-w-[45vw]`}
              style={{
                opacity,
                transition: "opacity 0.15s ease-out",
                transform: overlay.position === "center"
                  ? `translate(-50%, -50%) scale(${0.95 + opacity * 0.05})`
                  : `scale(${0.95 + opacity * 0.05})`,
              }}
            >
              {/* Label */}
              <p className="font-display text-xs md:text-sm uppercase tracking-[0.3em] text-[#FFC000] mb-4 md:mb-6" style={{ textWrap: "balance" }}>
                {overlay.label}
              </p>

              {/* Headline */}
              <h2
                className="font-display text-white leading-[0.92] uppercase"
                style={{
                  fontSize: "clamp(2.5rem, 7vw, 5rem)",
                  letterSpacing: "-0.02em",
                  textWrap: "balance",
                }}
              >
                {overlay.headline.split("\n").map((line, i) => (
                  <span key={i} className="block">
                    {line}
                  </span>
                ))}
              </h2>

              {/* Subtext */}
              <p className="text-[#9A9A9A] text-sm md:text-base font-light mt-5 md:mt-8 max-w-md tracking-wide leading-relaxed" style={{ textWrap: "balance" }}>
                {overlay.subtext}
              </p>
            </div>
          )
        })}

        {/* Scroll Progress Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-10">
          <div className="w-32 h-[2px] bg-[#303030] overflow-hidden">
            <div
              className="h-full bg-[#FFC000] transition-all duration-100"
              style={{ width: `${scrollProgress * 100}%` }}
            />
          </div>
          <span className="font-display text-xs uppercase tracking-[0.2em] text-[#7D7D7D]">
            Scroll to Explore
          </span>
        </div>

        {/* Scroll hint - fades out after 5% */}
        <div
          className="absolute bottom-24 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          style={{
            opacity: Math.max(0, 1 - scrollProgress * 20),
            transition: "opacity 0.3s ease",
          }}
        >
          <div className="w-[1px] h-16 bg-gradient-to-b from-transparent via-[#FFC000] to-transparent animate-pulse" />
        </div>
      </div>
    </div>
  )
}
