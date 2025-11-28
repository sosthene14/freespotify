"use client"

import { Play, Clock } from "lucide-react"
import Image from "next/image"
import { type Playlist, type Song } from "@/lib/music-data"

interface PlaylistViewProps {
  playlist: Playlist
  onSongSelect: (song: Song) => void
}

export function PlaylistView({ playlist, onSongSelect }: PlaylistViewProps) {
  return (
    <div className="flex-1 overflow-y-auto">
      {/* Header */}
      <div className="bg-gradient-to-b from-primary/20 to-background p-8 flex items-end gap-6">
        <Image
          src={playlist.image}
          alt={playlist.title}
          width={232}
          height={232}
          className="w-58 h-58 rounded shadow-2xl"
        />
        <div>
          <p className="text-sm font-bold mb-2">PLAYLIST</p>
          <h1 className="text-6xl font-bold mb-6">{playlist.title}</h1>
          <p className="text-sm text-muted-foreground mb-2">{playlist.description}</p>
          <p className="text-sm">
            <span className="font-bold">Spotify</span> • {playlist.songs.length} chansons
          </p>
        </div>
      </div>

      {/* Controls */}
      <div className="bg-background/95 backdrop-blur p-6">
        <button className="w-14 h-14 bg-primary rounded-full flex items-center justify-center hover:scale-105 transition">
          <Play className="w-6 h-6 text-primary-foreground fill-current ml-1" />
        </button>
      </div>

      {/* Song list */}
      <div className="px-6 pb-6">
        <div className="grid grid-cols-[16px_4fr_2fr_1fr] gap-4 px-4 py-2 text-sm text-muted-foreground border-b border-border mb-2">
          <div>#</div>
          <div>TITRE</div>
          <div>ALBUM</div>
          <div className="flex justify-end">
            <Clock className="w-4 h-4" />
          </div>
        </div>

        {playlist.songs.map((song, index) => (
          <button
            key={song.id}
            onClick={() => onSongSelect(song)}
            className="grid grid-cols-[16px_4fr_2fr_1fr] gap-4 px-4 py-2 rounded hover:bg-secondary/50 group w-full text-left"
          >
            <div className="flex items-center text-muted-foreground group-hover:text-foreground">
              {index + 1}
            </div>
            <div className="flex items-center gap-3">
              <Image
                src={song.image}
                alt={song.title}
                width={40}
                height={40}
                className="w-10 h-10 rounded"
              />
              <div>
                <p className="font-medium group-hover:text-primary">{song.title}</p>
                <p className="text-sm text-muted-foreground">{song.artist}</p>
              </div>
            </div>
            <div className="flex items-center text-sm text-muted-foreground">
              {song.album}
            </div>
            <div className="flex items-center justify-end text-sm text-muted-foreground">
              {song.duration}
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
