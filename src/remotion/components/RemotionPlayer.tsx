"use client"

import { Player, PlayerRef } from "@remotion/player"
import { useRef } from "react"
import { KulhadPizza } from "@/remotion/compositions/KulhadPizza"

export function RemotionPlayer() {
  const playerRef = useRef<PlayerRef>(null)

  return (
    <div style={{ width: "100%", aspectRatio: "16/9", backgroundColor: "#000" }}>
      <Player
        ref={playerRef}
        compositionWidth={1920}
        compositionHeight={1080}
        fps={30}
        durationInFrames={90}
        controls={false}
        loop={true}
        autoPlay={true}
        component={KulhadPizza}
        style={{
          width: "100%",
          height: "100%",
        }}
      />
    </div>
  )
}
