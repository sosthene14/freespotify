"use client"

import { useState, useEffect, useRef } from "react"
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Shuffle,
  Repeat,
  Volume2,
  Maximize2,
  ListMusic,
  MonitorSpeaker,
  Mic2,
  Heart,
} from "lucide-react"
import { Slider } from "@/components/ui/slider"
import Image from "next/image"
import { type Song } from "@/lib/music-data"

interface PlayerProps {
  currentSong: Song | null
}

export function Player({ currentSong }: PlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState([0])
  const [volume, setVolume] = useState([70])
  const iframeRef = useRef<HTMLIFrameElement>(null)

  const getYoutubeEmbedUrl = (url: string) => {
    const videoId = url.split("v=")[1]?.split("&")[0]
    return `https://www.youtube.com/embed/${videoId}?enablejsapi=1&autoplay=${isPlaying ? 1 : 0}`
  }

  useEffect(() => {
    if (currentSong && isPlaying) {
      // Reset progress when new song starts
      setProgress([0])
    }
  }, [currentSong, isPlaying])

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying)
  }

  if (!currentSong) {
    return (
      <footer className="h-[90px] bg-background px-4 flex items-center justify-between border-t border-border">
        <div className="flex items-center gap-4 w-[30%] min-w-[180px]">
          <div className="w-14 h-14 bg-secondary rounded-md flex items-center justify-center">
            <ListMusic className="w-6 h-6 text-muted-foreground" />
          </div>
          <div className="truncate">
            <p className="text-sm font-medium text-muted-foreground">Aucune chanson sélectionnée</p>
            <p className="text-xs text-muted-foreground">Choisissez une chanson pour commencer</p>
          </div>
        </div>

        <div className="flex flex-col items-center gap-2 w-[40%] max-w-[722px]">
          <div className="flex items-center gap-4">
            <button disabled className="text-muted-foreground/50">
              <Shuffle className="w-4 h-4" />
            </button>
            <button disabled className="text-muted-foreground/50">
              <SkipBack className="w-5 h-5 fill-current" />
            </button>
            <button
              disabled
              className="w-8 h-8 bg-foreground/20 rounded-full flex items-center justify-center"
            >
              <Play className="w-4 h-4 text-background/50 fill-current ml-0.5" />
            </button>
            <button disabled className="text-muted-foreground/50">
              <SkipForward className="w-5 h-5 fill-current" />
            </button>
            <button disabled className="text-muted-foreground/50">
              <Repeat className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-2 w-full">
            <span className="text-xs text-muted-foreground w-10 text-right">0:00</span>
            <Slider value={[0]} max={100} step={1} className="flex-1 cursor-pointer" disabled />
            <span className="text-xs text-muted-foreground w-10">0:00</span>
          </div>
        </div>

        <div className="flex items-center gap-3 w-[30%] justify-end">
          <button disabled className="text-muted-foreground/50">
            <Volume2 className="w-4 h-4" />
          </button>
        </div>
      </footer>
    )
  }

  return (
    <>
      {/* Hidden YouTube Player */}
      {currentSong && (
        <div className="hidden">
          <iframe
            ref={iframeRef}
            width="0"
            height="0"
            src={getYoutubeEmbedUrl(currentSong.youtubeUrl)}
            allow="autoplay; encrypted-media"
            allowFullScreen
          />
        </div>
      )}

      <footer className="h-[90px] bg-background px-4 flex items-center justify-between border-t border-border">
        {/* Currently playing */}
        <div className="flex items-center gap-4 w-[30%] min-w-[180px]">
          <Image
            src={currentSong.image}
            alt={currentSong.title}
            width={56}
            height={56}
            className="w-14 h-14 rounded-md"
          />
          <div className="truncate">
            <p className="text-sm font-medium truncate hover:underline cursor-pointer">{currentSong.title}</p>
            <p className="text-xs text-muted-foreground truncate hover:underline cursor-pointer">
              {currentSong.artist}
            </p>
          </div>
          <button className="text-muted-foreground hover:text-foreground transition">
            <Heart className="w-4 h-4" />
          </button>
        </div>

        {/* Player controls */}
        <div className="flex flex-col items-center gap-2 w-[40%] max-w-[722px]">
          <div className="flex items-center gap-4">
            <button className="text-muted-foreground hover:text-foreground transition">
              <Shuffle className="w-4 h-4" />
            </button>
            <button className="text-muted-foreground hover:text-foreground transition">
              <SkipBack className="w-5 h-5 fill-current" />
            </button>
            <button
              onClick={handlePlayPause}
              className="w-8 h-8 bg-foreground rounded-full flex items-center justify-center hover:scale-105 transition"
            >
              {isPlaying ? (
                <Pause className="w-4 h-4 text-background fill-current" />
              ) : (
                <Play className="w-4 h-4 text-background fill-current ml-0.5" />
              )}
            </button>
            <button className="text-muted-foreground hover:text-foreground transition">
              <SkipForward className="w-5 h-5 fill-current" />
            </button>
            <button className="text-muted-foreground hover:text-foreground transition">
              <Repeat className="w-4 h-4" />
            </button>
          </div>

          {/* Progress bar */}
          <div className="flex items-center gap-2 w-full">
            <span className="text-xs text-muted-foreground w-10 text-right">0:00</span>
            <Slider value={progress} onValueChange={setProgress} max={100} step={1} className="flex-1 cursor-pointer" />
            <span className="text-xs text-muted-foreground w-10">{currentSong.duration}</span>
          </div>
        </div>

        {/* Extra controls */}
        <div className="flex items-center gap-3 w-[30%] justify-end">
          <button className="text-muted-foreground hover:text-foreground transition">
            <Mic2 className="w-4 h-4" />
          </button>
          <button className="text-muted-foreground hover:text-foreground transition">
            <ListMusic className="w-4 h-4" />
          </button>
          <button className="text-muted-foreground hover:text-foreground transition">
            <MonitorSpeaker className="w-4 h-4" />
          </button>
          <div className="flex items-center gap-2">
            <button className="text-muted-foreground hover:text-foreground transition">
              <Volume2 className="w-4 h-4" />
            </button>
            <Slider value={volume} onValueChange={setVolume} max={100} step={1} className="w-24 cursor-pointer" />
          </div>
          <button className="text-muted-foreground hover:text-foreground transition">
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>
      </footer>
    </>
  )
}
