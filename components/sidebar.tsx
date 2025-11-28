import { Home, Search, Library, Plus, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Sidebar() {
  return (
    <aside className="w-[340px] flex flex-col gap-2 shrink-0">
      {/* Navigation */}
      <nav className="bg-card rounded-lg p-4">
        <ul className="space-y-4">
          <li>
            <a href="#" className="flex items-center gap-4 text-foreground font-bold hover:text-foreground transition">
              <Home className="w-6 h-6" />
              <span>Home</span>
            </a>
          </li>
          <li>
            <a
              href="#"
              className="flex items-center gap-4 text-muted-foreground font-bold hover:text-foreground transition"
            >
              <Search className="w-6 h-6" />
              <span>Search</span>
            </a>
          </li>
        </ul>
      </nav>

      {/* Library */}
      <div className="bg-card rounded-lg flex-1 flex flex-col overflow-hidden">
        <div className="p-4 flex items-center justify-between">
          <button className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition">
            <Library className="w-6 h-6" />
            <span className="font-bold">Your Library</span>
          </button>
          <button className="text-muted-foreground hover:text-foreground hover:bg-accent rounded-full p-2 transition">
            <Plus className="w-5 h-5" />
          </button>
        </div>

        <div className="px-4 pb-4 flex-1 overflow-y-auto">
          {/* Create playlist card */}
          <div className="bg-secondary rounded-lg p-4 mb-4">
            <h3 className="font-bold mb-1">Create your first playlist</h3>
            <p className="text-sm text-muted-foreground mb-4">It's easy, we'll help you</p>
            <Button
              variant="secondary"
              className="bg-foreground text-background hover:bg-foreground/90 rounded-full text-sm font-bold"
            >
              Create playlist
            </Button>
          </div>

          {/* Browse podcasts card */}
          <div className="bg-secondary rounded-lg p-4 mb-6">
            <h3 className="font-bold mb-1">Let's find some podcasts to follow</h3>
            <p className="text-sm text-muted-foreground mb-4">We'll keep you updated on new episodes</p>
            <Button
              variant="secondary"
              className="bg-foreground text-background hover:bg-foreground/90 rounded-full text-sm font-bold"
            >
              Browse podcasts
            </Button>
          </div>

          {/* Legal links */}
          <div className="text-xs text-muted-foreground space-y-2">
            <div className="flex flex-wrap gap-x-4 gap-y-1">
              <a href="#" className="hover:underline">
                Legal
              </a>
              <a href="#" className="hover:underline">
                Safety & Privacy Center
              </a>
              <a href="#" className="hover:underline">
                Privacy Policy
              </a>
              <a href="#" className="hover:underline">
                Cookies
              </a>
              <a href="#" className="hover:underline">
                About Ads
              </a>
              <a href="#" className="hover:underline">
                Accessibility
              </a>
            </div>
            <a href="#" className="hover:underline block">
              Cookies
            </a>
          </div>

          {/* Language button */}
          <Button
            variant="outline"
            className="mt-6 rounded-full text-sm font-bold gap-2 border-muted-foreground/50 hover:border-foreground hover:bg-transparent bg-transparent"
          >
            <Globe className="w-4 h-4" />
            English
          </Button>
        </div>
      </div>
    </aside>
  )
}
