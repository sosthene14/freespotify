import { Play } from "lucide-react"
import Image from "next/image"

interface PlaylistCardProps {
  title: string
  description: string
  image: string
  onClick?: () => void
}

export function PlaylistCard({ title, description, image, onClick }: PlaylistCardProps) {
  return (
    <div 
      onClick={onClick}
      className="group p-4 bg-secondary/50 hover:bg-secondary rounded-md cursor-pointer transition-colors relative"
    >
      <div className="relative mb-4">
        <Image
          src={image || "/placeholder.svg"}
          alt={title}
          width={160}
          height={160}
          className="w-full aspect-square object-cover rounded-md shadow-lg"
        />
        {/* Play button */}
        <button className="absolute bottom-2 right-2 w-12 h-12 bg-primary rounded-full flex items-center justify-center shadow-xl opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:scale-105">
          <Play className="w-5 h-5 text-primary-foreground fill-current ml-1" />
        </button>
      </div>
      <h3 className="font-bold text-sm mb-1 truncate">{title}</h3>
      <p className="text-xs text-muted-foreground line-clamp-2">{description}</p>
    </div>
  )
}
