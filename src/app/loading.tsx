export default function Loading() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="text-center">
        <div className="relative w-16 h-16 mx-auto">
          <div className="absolute inset-0 border-2 border-[#FFC000] animate-ping rounded-full opacity-20" />
          <div className="absolute inset-0 border-2 border-[#FFC000] rounded-full animate-spin" />
        </div>
        <p className="text-[#FFC000] font-display text-xl mt-8 tracking-widest uppercase animate-pulse">
          Loading...
        </p>
      </div>
    </div>
  )
}