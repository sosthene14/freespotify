import { Play } from "lucide-react"
import Image from "next/image"

interface QuickPlayCardProps {
  title: string
  image: string
  onClick?: () => void
}

export function QuickPlayCard({ title, image, onClick }: QuickPlayCardProps) {
  return (
    <div 
      onClick={onClick}
      className="group bg-foreground/10 hover:bg-foreground/20 rounded-md flex items-center gap-4 overflow-hidden cursor-pointer transition-colors relative"
    >
      <Image
        src={image || "/placeholder.svg"}
        alt={title}
        width={64}
        height={64}
        className="w-16 h-16 object-cover shadow-lg"
      />
      <span className="font-bold text-sm truncate pr-12">{title}</span>

      {/* Play button */}
      <button className="absolute right-3 w-12 h-12 bg-primary rounded-full flex items-center justify-center shadow-xl opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:scale-105">
        <Play className="w-5 h-5 text-primary-foreground fill-current ml-1" />
      </button>
    </div>
  )
}
