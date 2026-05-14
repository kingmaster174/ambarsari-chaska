import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from "remotion"

export const KulhadPizza: React.FC = () => {
  const frame = useCurrentFrame()
  const { fps, width, height } = useVideoConfig()

  // Spring animation for scale
  const scale = spring({
    frame,
    fps,
    config: {
      damping: 200,
      stiffness: 100,
    },
  })

  // Interpolate values
  const rotation = interpolate(frame, [0, 90], [0, 10])
  const glowOpacity = interpolate(frame, [0, 45, 90], [0, 1, 0])

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#000000",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Glow effect */}
      <div
        style={{
          position: "absolute",
          width: width * 0.5,
          height: height * 0.5,
          borderRadius: "50%",
          backgroundColor: "#FFC000",
          opacity: glowOpacity * 0.3,
          filter: "blur(60px)",
        }}
      />

      {/* Main pizza circle */}
      <div
        style={{
          transform: `scale(${1 + scale * 0.2}) rotate(${rotation}deg)`,
          width: width * 0.5,
          height: height * 0.5,
          backgroundColor: "#FFC000",
          borderRadius: "50%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: `0 0 ${80 + frame}px rgba(255, 192, 0, 0.5)`,
        }}
      >
        <span
          style={{
            fontSize: width * 0.05,
            fontFamily: "system-ui",
            fontWeight: 700,
            color: "#000",
            textAlign: "center",
          }}
        >
          KULHAD
        </span>
        <span
          style={{
            fontSize: width * 0.05,
            fontFamily: "system-ui",
            fontWeight: 300,
            color: "#000",
          }}
        >
          PIZZA
        </span>
      </div>

      {/* Steam lines */}
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            width: 4,
            height: 60 + i * 20,
            backgroundColor: "rgba(255, 255, 255, 0.3)",
            borderRadius: 2,
            left: width * (0.4 + i * 0.08),
            top: height * 0.2,
            transform: `translateY(${frame * 2}px)`,
            opacity: interpolate(frame, [0, 30, 60, 90], [0, 0.5, 0.5, 0]),
          }}
        />
      ))}
    </AbsoluteFill>
  )
}