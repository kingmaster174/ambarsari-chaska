"use client"

import { useEffect, useRef, useState } from "react"

const TOTAL_FRAMES = 92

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
        img.onerror = () => resolve(img) // Resolve anyway to not block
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
    if (!canvasRef.current || images.length === 0 || isLoading) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const frameIndex = Math.min(currentFrame - 1, images.length - 1)
    const img = images[frameIndex]
    if (!img) return

    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const imgRatio = img.width / img.height
    const canvasRatio = canvas.width / canvas.height

    let drawWidth = canvas.width
    let drawHeight = canvas.height
    let offsetX = 0
    let offsetY = 0

    if (imgRatio > canvasRatio) {
      drawHeight = canvas.height
      drawWidth = canvas.height * imgRatio
      offsetX = (canvas.width - drawWidth) / 2
      offsetY = 0
    } else {
      drawWidth = canvas.width
      drawHeight = canvas.width / imgRatio
      offsetX = 0
      offsetY = (canvas.height - drawHeight) / 2
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight)
  }, [currentFrame, images, isLoading])

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-black flex items-center justify-center">
        <p className="font-display text-sm uppercase tracking-widest text-[#7D7D7D]">
          Preparing Experience...
        </p>
      </div>
    )
  }

  return (
    <div ref={containerRef} className="h-[500vh] relative">
      {/* Fixed canvas for scroll animation */}
      <div className="fixed inset-0 w-full h-screen -z-10">
        <canvas ref={canvasRef} className="w-full h-full" />

        {/* Scroll Progress Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <div className="w-32 h-1 bg-[#202020]">
            <div
              className="h-full bg-[#FFC000] transition-all duration-100"
              style={{ width: `${scrollProgress * 100}%` }}
            />
          </div>
          <span className="font-display text-xs uppercase tracking-widest text-[#7D7D7D]">
            Scroll to Explore
          </span>
        </div>
      </div>
    </div>
  )
}