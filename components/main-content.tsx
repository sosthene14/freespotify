"use client"

import { useState } from "react"
import { PlaylistCard } from "@/components/playlist-card"
import { QuickPlayCard } from "@/components/quick-play-card"
import { PlaylistView } from "@/components/playlist-view"
import { SearchBar } from "@/components/search-bar"
import { playlists, type Playlist, type Song } from "@/lib/music-data"

interface MainContentProps {
  onSongSelect: (song: Song) => void
}

export function MainContent({ onSongSelect }: MainContentProps) {
  const [selectedPlaylist, setSelectedPlaylist] = useState<Playlist | null>(null)

  const quickPlays = playlists.slice(0, 6)
  const popularPlaylists = playlists.slice(1, 6)
  const madeForYou = playlists.slice(6, 10)

  const handlePlaylistClick = (playlistId: string) => {
    const playlist = playlists.find(p => p.id === playlistId)
    if (playlist) {
      setSelectedPlaylist(playlist)
    }
  }

  const handleBackToHome = () => {
    setSelectedPlaylist(null)
  }

  if (selectedPlaylist) {
    return (
      <div className="flex-1 flex flex-col">
        <div className="p-6 pb-4">
          <button
            onClick={handleBackToHome}
            className="text-sm font-bold text-muted-foreground hover:text-foreground mb-4"
          >
            ← Retour
          </button>
          <SearchBar onSongSelect={onSongSelect} onPlaylistSelect={setSelectedPlaylist} />
        </div>
        <PlaylistView playlist={selectedPlaylist} onSongSelect={onSongSelect} />
      </div>
    )
  }

  return (
    <div className="flex-1 overflow-y-auto px-6 pb-6">
      {/* Search Bar */}
      <section className="py-6 sticky top-0 bg-background z-10">
        <SearchBar onSongSelect={onSongSelect} onPlaylistSelect={setSelectedPlaylist} />
      </section>

      {/* Quick play section */}
      <section className="mb-8">
        <div className="grid grid-cols-3 gap-2">
          {quickPlays.map((item) => (
            <QuickPlayCard 
              key={item.id} 
              title={item.title} 
              image={item.image}
              onClick={() => handlePlaylistClick(item.id)}
            />
          ))}
        </div>
      </section>

      {/* Popular playlists */}
      <section className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold hover:underline cursor-pointer">Popular Playlists</h2>
          <a href="#" className="text-sm font-bold text-muted-foreground hover:underline">
            Show all
          </a>
        </div>
        <div className="grid grid-cols-5 gap-6">
          {popularPlaylists.map((playlist) => (
            <PlaylistCard 
              key={playlist.id} 
              {...playlist}
              onClick={() => handlePlaylistClick(playlist.id)}
            />
          ))}
        </div>
      </section>

      {/* Made for you */}
      <section className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold hover:underline cursor-pointer">Made For You</h2>
          <a href="#" className="text-sm font-bold text-muted-foreground hover:underline">
            Show all
          </a>
        </div>
        <div className="grid grid-cols-5 gap-6">
          {madeForYou.map((playlist) => (
            <PlaylistCard 
              key={playlist.id} 
              {...playlist}
              onClick={() => handlePlaylistClick(playlist.id)}
            />
          ))}
        </div>
      </section>
    </div>
  )
}
