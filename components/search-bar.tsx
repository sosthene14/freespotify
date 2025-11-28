"use client"

import { useState, useEffect } from "react"
import { Search, X } from "lucide-react"
import { searchSongs, searchPlaylists, type Song, type Playlist } from "@/lib/music-data"
import Image from "next/image"

interface SearchBarProps {
  onSongSelect?: (song: Song) => void
  onPlaylistSelect?: (playlist: Playlist) => void
}

export function SearchBar({ onSongSelect, onPlaylistSelect }: SearchBarProps) {
  const [query, setQuery] = useState("")
  const [songResults, setSongResults] = useState<Song[]>([])
  const [playlistResults, setPlaylistResults] = useState<Playlist[]>([])
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    if (query.trim()) {
      setSongResults(searchSongs(query))
      setPlaylistResults(searchPlaylists(query))
      setIsOpen(true)
    } else {
      setSongResults([])
      setPlaylistResults([])
      setIsOpen(false)
    }
  }, [query])

  const handleClear = () => {
    setQuery("")
    setIsOpen(false)
  }

  const handleSongClick = (song: Song) => {
    onSongSelect?.(song)
    setIsOpen(false)
  }

  const handlePlaylistClick = (playlist: Playlist) => {
    onPlaylistSelect?.(playlist)
    setIsOpen(false)
  }

  return (
    <div className="relative w-full max-w-md">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Rechercher des chansons, artistes..."
          className="w-full pl-10 pr-10 py-3 bg-secondary rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-primary"
        />
        {query && (
          <button
            onClick={handleClear}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {isOpen && (songResults.length > 0 || playlistResults.length > 0) && (
        <div className="absolute top-full mt-2 w-full bg-card rounded-lg shadow-xl max-h-[500px] overflow-y-auto z-50 border border-border">
          {playlistResults.length > 0 && (
            <div className="p-2">
              <h3 className="text-xs font-bold text-muted-foreground px-3 py-2">PLAYLISTS</h3>
              {playlistResults.map((playlist) => (
                <button
                  key={playlist.id}
                  onClick={() => handlePlaylistClick(playlist)}
                  className="w-full flex items-center gap-3 p-2 hover:bg-secondary rounded-md transition"
                >
                  <Image
                    src={playlist.image}
                    alt={playlist.title}
                    width={48}
                    height={48}
                    className="w-12 h-12 rounded"
                  />
                  <div className="flex-1 text-left">
                    <p className="text-sm font-medium">{playlist.title}</p>
                    <p className="text-xs text-muted-foreground">{playlist.description}</p>
                  </div>
                </button>
              ))}
            </div>
          )}

          {songResults.length > 0 && (
            <div className="p-2">
              <h3 className="text-xs font-bold text-muted-foreground px-3 py-2">CHANSONS</h3>
              {songResults.map((song) => (
                <button
                  key={song.id}
                  onClick={() => handleSongClick(song)}
                  className="w-full flex items-center gap-3 p-2 hover:bg-secondary rounded-md transition"
                >
                  <Image
                    src={song.image}
                    alt={song.title}
                    width={48}
                    height={48}
                    className="w-12 h-12 rounded"
                  />
                  <div className="flex-1 text-left">
                    <p className="text-sm font-medium">{song.title}</p>
                    <p className="text-xs text-muted-foreground">{song.artist} • {song.album}</p>
                  </div>
                  <span className="text-xs text-muted-foreground">{song.duration}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
