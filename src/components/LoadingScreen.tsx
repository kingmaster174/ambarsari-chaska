"use client"

import { useState, useEffect } from "react"

interface LoadingScreenProps {
  onComplete: () => void
}

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0)
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setTimeout(() => {
            setIsVisible(false)
            setTimeout(onComplete, 500)
          }, 300)
          return 100
        }
        return prev + 2
      })
    }, 40)

    return () => clearInterval(interval)
  }, [onComplete])

  if (!isVisible) return null

  return (
    <div
      className={`fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center transition-opacity duration-500 ${
        isVisible ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
    >
      {/* Logo */}
      <div className="mb-12 text-center">
        <h1 className="font-display text-4xl md:text-6xl tracking-wider text-white">
          AMBARSARI
        </h1>
        <h2 className="font-display text-4xl md:text-6xl tracking-wider text-[#FFC000]">
          CHASKA
        </h2>
      </div>

      {/* Progress Bar */}
      <div className="w-64 h-1 bg-[#202020]">
        <div
          className="h-full bg-[#FFC000] transition-all duration-100 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Loading Text */}
      <p className="mt-6 font-display text-sm uppercase tracking-widest text-[#7D7D7D]">
        Loading Experience {progress}%
      </p>
    </div>
  )
}