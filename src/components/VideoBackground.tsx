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
  alt,
  overlayOpacity = 0.7,
  className = "",
}: VideoBackgroundProps) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        // Autoplay was prevented by browser - will show first frame instead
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
        aria-label={alt || "Background video"}
      >
        <source src={src} type="video/mp4" />
      </video>
      <div
        className="absolute inset-0 bg-black"
        style={{ opacity: overlayOpacity }}
        aria-hidden="true"
      />
    </div>
  )
}
