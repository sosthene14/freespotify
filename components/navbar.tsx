import { ChevronLeft, ChevronRight, Search, Download } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Navbar() {
  return (
    <header className="flex items-center justify-between px-6 py-4 bg-transparent">
      <div className="flex items-center gap-4">
        {/* Navigation arrows */}
        <div className="flex gap-2">
          <button className="w-8 h-8 bg-background/70 rounded-full flex items-center justify-center text-foreground/70 hover:text-foreground transition">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button className="w-8 h-8 bg-background/70 rounded-full flex items-center justify-center text-foreground/70 hover:text-foreground transition">
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Search bar */}
        <div className="relative">
          <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="What do you want to play?"
            className="w-[400px] h-12 bg-secondary rounded-full pl-12 pr-4 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-foreground/20"
          />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <a href="#" className="text-muted-foreground hover:text-foreground font-bold text-sm px-4 py-2 transition">
          Premium
        </a>
        <a href="#" className="text-muted-foreground hover:text-foreground font-bold text-sm px-4 py-2 transition">
          Support
        </a>
        <a href="#" className="text-muted-foreground hover:text-foreground font-bold text-sm px-4 py-2 transition">
          Download
        </a>

        <div className="h-6 w-px bg-muted-foreground/30 mx-2" />

        <Button
          variant="ghost"
          className="text-muted-foreground hover:text-foreground font-bold text-sm gap-2 hover:bg-transparent hover:scale-105 transition"
        >
          <Download className="w-4 h-4" />
          Install App
        </Button>

        <a href="#" className="text-muted-foreground hover:text-foreground font-bold text-sm px-4 py-2 transition">
          Sign up
        </a>
        <Button className="bg-foreground text-background hover:bg-foreground/90 rounded-full font-bold px-8">
          Log in
        </Button>
      </div>
    </header>
  )
}
