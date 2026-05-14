import Link from "next/link"

export default function NotFound() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <div className="text-center px-4">
        <h1 className="font-display text-[12rem] md:text-[16rem] leading-none text-[#FFC000] select-none">
          404
        </h1>
        <p className="text-white/80 text-xl md:text-2xl mt-2">Page not found</p>
        <p className="text-white/50 text-sm mt-4 max-w-md mx-auto">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link
          href="/"
          className="inline-block mt-10 px-8 py-3 bg-[#FFC000] text-black font-display text-lg tracking-wider hover:bg-[#e6ae00] transition-colors"
        >
          Back to Home
        </Link>
      </div>
    </div>
  )
}