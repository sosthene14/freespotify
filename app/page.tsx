"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { MainContent } from "@/components/main-content"
import { Player } from "@/components/player"
import { Navbar } from "@/components/navbar"
import { type Song } from "@/lib/music-data"

export default function SpotifyClone() {
  const [currentSong, setCurrentSong] = useState<Song | null>(null)

  const handleSongSelect = (song: Song) => {
    setCurrentSong(song)
  }

  return (
    <div className="h-screen flex flex-col bg-background overflow-hidden">
      <div className="flex flex-1 gap-2 p-2 overflow-hidden">
        <Sidebar />
        <main className="flex-1 bg-card rounded-lg overflow-hidden flex flex-col">
          <Navbar />
          <MainContent onSongSelect={handleSongSelect} />
        </main>
      </div>
      <Player currentSong={currentSong} />
    </div>
  )
}
