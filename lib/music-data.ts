export interface Song {
  id: string
  title: string
  artist: string
  album: string
  duration: string
  youtubeUrl: string
  image: string
  genre: string
}

export interface Playlist {
  id: string
  title: string
  description: string
  image: string
  songs: Song[]
}

export const songs: Song[] = [
  // Pop Hits
  {
    id: "1",
    title: "Blinding Lights",
    artist: "The Weeknd",
    album: "After Hours",
    duration: "3:20",
    youtubeUrl: "https://www.youtube.com/watch?v=4NRXx6U8ABQ",
    image: "/placeholder.svg?height=56&width=56",
    genre: "pop"
  },
  {
    id: "2",
    title: "Levitating",
    artist: "Dua Lipa",
    album: "Future Nostalgia",
    duration: "3:23",
    youtubeUrl: "https://www.youtube.com/watch?v=TUVcZfQe-Kw",
    image: "/placeholder.svg?height=56&width=56",
    genre: "pop"
  },
  {
    id: "3",
    title: "Anti-Hero",
    artist: "Taylor Swift",
    album: "Midnights",
    duration: "3:20",
    youtubeUrl: "https://www.youtube.com/watch?v=b1kbLwvqugk",
    image: "/placeholder.svg?height=56&width=56",
    genre: "pop"
  },
  {
    id: "4",
    title: "Flowers",
    artist: "Miley Cyrus",
    album: "Endless Summer Vacation",
    duration: "3:20",
    youtubeUrl: "https://www.youtube.com/watch?v=G7KNmW9a75Y",
    image: "/placeholder.svg?height=56&width=56",
    genre: "pop"
  },
  {
    id: "5",
    title: "As It Was",
    artist: "Harry Styles",
    album: "Harry's House",
    duration: "2:47",
    youtubeUrl: "https://www.youtube.com/watch?v=H5v3kku4y6Q",
    image: "/placeholder.svg?height=56&width=56",
    genre: "pop"
  },

  // Hip Hop / Rap
  {
    id: "6",
    title: "SICKO MODE",
    artist: "Travis Scott",
    album: "ASTROWORLD",
    duration: "5:12",
    youtubeUrl: "https://www.youtube.com/watch?v=6ONRf7h3Mdk",
    image: "/placeholder.svg?height=56&width=56",
    genre: "hip-hop"
  },
  {
    id: "7",
    title: "God's Plan",
    artist: "Drake",
    album: "Scorpion",
    duration: "3:18",
    youtubeUrl: "https://www.youtube.com/watch?v=xpVfcZ0ZcFM",
    image: "/placeholder.svg?height=56&width=56",
    genre: "hip-hop"
  },
  {
    id: "8",
    title: "HUMBLE.",
    artist: "Kendrick Lamar",
    album: "DAMN.",
    duration: "2:57",
    youtubeUrl: "https://www.youtube.com/watch?v=tvTRZJ-4EyI",
    image: "/placeholder.svg?height=56&width=56",
    genre: "hip-hop"
  },
  {
    id: "9",
    title: "Starboy",
    artist: "The Weeknd ft. Daft Punk",
    album: "Starboy",
    duration: "3:50",
    youtubeUrl: "https://www.youtube.com/watch?v=34Na4j8AVgA",
    image: "/placeholder.svg?height=56&width=56",
    genre: "hip-hop"
  },
  {
    id: "10",
    title: "Circles",
    artist: "Post Malone",
    album: "Hollywood's Bleeding",
    duration: "3:35",
    youtubeUrl: "https://www.youtube.com/watch?v=wXhTHyIgQ_U",
    image: "/placeholder.svg?height=56&width=56",
    genre: "hip-hop"
  },

  // Rock Classics
  {
    id: "11",
    title: "Bohemian Rhapsody",
    artist: "Queen",
    album: "A Night at the Opera",
    duration: "5:55",
    youtubeUrl: "https://www.youtube.com/watch?v=fJ9rUzIMcZQ",
    image: "/placeholder.svg?height=56&width=56",
    genre: "rock"
  },
  {
    id: "12",
    title: "Stairway to Heaven",
    artist: "Led Zeppelin",
    album: "Led Zeppelin IV",
    duration: "8:02",
    youtubeUrl: "https://www.youtube.com/watch?v=QkF3oxziUI4",
    image: "/placeholder.svg?height=56&width=56",
    genre: "rock"
  },
  {
    id: "13",
    title: "Hotel California",
    artist: "Eagles",
    album: "Hotel California",
    duration: "6:30",
    youtubeUrl: "https://www.youtube.com/watch?v=09839DpTctU",
    image: "/placeholder.svg?height=56&width=56",
    genre: "rock"
  },
  {
    id: "14",
    title: "Sweet Child O' Mine",
    artist: "Guns N' Roses",
    album: "Appetite for Destruction",
    duration: "5:56",
    youtubeUrl: "https://www.youtube.com/watch?v=1w7OgIMMRc4",
    image: "/placeholder.svg?height=56&width=56",
    genre: "rock"
  },
  {
    id: "15",
    title: "Smells Like Teen Spirit",
    artist: "Nirvana",
    album: "Nevermind",
    duration: "5:01",
    youtubeUrl: "https://www.youtube.com/watch?v=hTWKbfoikeg",
    image: "/placeholder.svg?height=56&width=56",
    genre: "rock"
  },

  // Chill / Electronic
  {
    id: "16",
    title: "Midnight City",
    artist: "M83",
    album: "Hurry Up, We're Dreaming",
    duration: "4:04",
    youtubeUrl: "https://www.youtube.com/watch?v=dX3k_QDnzHE",
    image: "/placeholder.svg?height=56&width=56",
    genre: "electronic"
  },
  {
    id: "17",
    title: "Strobe",
    artist: "deadmau5",
    album: "For Lack of a Better Name",
    duration: "10:37",
    youtubeUrl: "https://www.youtube.com/watch?v=tKi9Z-f6qX4",
    image: "/placeholder.svg?height=56&width=56",
    genre: "electronic"
  },
  {
    id: "18",
    title: "Breathe",
    artist: "Télépopmusik",
    album: "Genetic World",
    duration: "4:45",
    youtubeUrl: "https://www.youtube.com/watch?v=vyut3GyQtn0",
    image: "/placeholder.svg?height=56&width=56",
    genre: "electronic"
  },
  {
    id: "19",
    title: "Teardrop",
    artist: "Massive Attack",
    album: "Mezzanine",
    duration: "5:29",
    youtubeUrl: "https://www.youtube.com/watch?v=u7K72X4eo_s",
    image: "/placeholder.svg?height=56&width=56",
    genre: "electronic"
  },
  {
    id: "20",
    title: "Intro",
    artist: "The xx",
    album: "xx",
    duration: "2:11",
    youtubeUrl: "https://www.youtube.com/watch?v=3gxNW2Ulpwk",
    image: "/placeholder.svg?height=56&width=56",
    genre: "electronic"
  },

  // 2010s Hits
  {
    id: "21",
    title: "Shape of You",
    artist: "Ed Sheeran",
    album: "÷ (Divide)",
    duration: "3:53",
    youtubeUrl: "https://www.youtube.com/watch?v=JGwWNGJdvx8",
    image: "/placeholder.svg?height=56&width=56",
    genre: "pop"
  },
  {
    id: "22",
    title: "Uptown Funk",
    artist: "Mark Ronson ft. Bruno Mars",
    album: "Uptown Special",
    duration: "4:30",
    youtubeUrl: "https://www.youtube.com/watch?v=OPf0YbXqDm0",
    image: "/placeholder.svg?height=56&width=56",
    genre: "pop"
  },
  {
    id: "23",
    title: "Rolling in the Deep",
    artist: "Adele",
    album: "21",
    duration: "3:48",
    youtubeUrl: "https://www.youtube.com/watch?v=rYEDA3JcQqw",
    image: "/placeholder.svg?height=56&width=56",
    genre: "pop"
  },
  {
    id: "24",
    title: "Radioactive",
    artist: "Imagine Dragons",
    album: "Night Visions",
    duration: "3:06",
    youtubeUrl: "https://www.youtube.com/watch?v=ktvTqknDobU",
    image: "/placeholder.svg?height=56&width=56",
    genre: "rock"
  },
  {
    id: "25",
    title: "Someone Like You",
    artist: "Adele",
    album: "21",
    duration: "4:45",
    youtubeUrl: "https://www.youtube.com/watch?v=hLQl3WQQoQ0",
    image: "/placeholder.svg?height=56&width=56",
    genre: "pop"
  },
]

export const playlists: Playlist[] = [
  {
    id: "liked-songs",
    title: "Liked Songs",
    description: "Your favorite tracks",
    image: "/liked-songs-heart-gradient.jpg",
    songs: [songs[0], songs[1], songs[2], songs[10], songs[11]]
  },
  {
    id: "todays-top-hits",
    title: "Today's Top Hits",
    description: "Jung Kook is on top of the Hottest 50!",
    image: "/todays-top-hits-pop-music.jpg",
    songs: [songs[0], songs[1], songs[2], songs[3], songs[4]]
  },
  {
    id: "rapcaviar",
    title: "RapCaviar",
    description: "New music from Drake, Travis Scott and more",
    image: "/rapcaviar-hip-hop.jpg",
    songs: [songs[5], songs[6], songs[7], songs[8], songs[9]]
  },
  {
    id: "all-out-2010s",
    title: "All Out 2010s",
    description: "The biggest songs of the 2010s",
    image: "/2010s-music-retro.jpg",
    songs: [songs[20], songs[21], songs[22], songs[23], songs[24]]
  },
  {
    id: "rock-classics",
    title: "Rock Classics",
    description: "Rock legends & iconic bands",
    image: "/rock-classics-guitar.jpg",
    songs: [songs[10], songs[11], songs[12], songs[13], songs[14]]
  },
  {
    id: "chill-hits",
    title: "Chill Hits",
    description: "Kick back to the best new and recent chill hits",
    image: "/chill-hits-relaxing.jpg",
    songs: [songs[15], songs[16], songs[17], songs[18], songs[19]]
  },
  {
    id: "daily-mix-1",
    title: "Daily Mix 1",
    description: "Taylor Swift, Ed Sheeran, Dua Lipa and more",
    image: "/daily-mix-1-colorful.jpg",
    songs: [songs[1], songs[2], songs[20], songs[3], songs[4]]
  },
  {
    id: "daily-mix-2",
    title: "Daily Mix 2",
    description: "The Weeknd, Post Malone, Drake and more",
    image: "/daily-mix-2-abstract.jpg",
    songs: [songs[0], songs[8], songs[9], songs[6], songs[7]]
  },
  {
    id: "discover-weekly",
    title: "Discover Weekly",
    description: "Your weekly mixtape of fresh music",
    image: "/discover-weekly-fresh.jpg",
    songs: [songs[15], songs[16], songs[17], songs[3], songs[4]]
  },
  {
    id: "release-radar",
    title: "Release Radar",
    description: "Catch all the latest music from artists you follow",
    image: "/release-radar-new-releases.jpg",
    songs: [songs[2], songs[3], songs[4], songs[0], songs[1]]
  },
]

// Fonction de recherche
export function searchSongs(query: string): Song[] {
  if (!query.trim()) return []
  
  const lowerQuery = query.toLowerCase()
  
  return songs.filter(song => 
    song.title.toLowerCase().includes(lowerQuery) ||
    song.artist.toLowerCase().includes(lowerQuery) ||
    song.album.toLowerCase().includes(lowerQuery) ||
    song.genre.toLowerCase().includes(lowerQuery)
  )
}

export function searchPlaylists(query: string): Playlist[] {
  if (!query.trim()) return []
  
  const lowerQuery = query.toLowerCase()
  
  return playlists.filter(playlist => 
    playlist.title.toLowerCase().includes(lowerQuery) ||
    playlist.description.toLowerCase().includes(lowerQuery)
  )
}

export function getPlaylistById(id: string): Playlist | undefined {
  return playlists.find(playlist => playlist.id === id)
}

export function getSongById(id: string): Song | undefined {
  return songs.find(song => song.id === id)
}
