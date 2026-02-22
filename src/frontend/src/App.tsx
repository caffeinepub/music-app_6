import { UnifiedSearchBar } from './components/UnifiedSearchBar';
import { SearchResults } from './components/SearchResults';
import { YouTubePlayer } from './components/YouTubePlayer';
import { useYouTubePlayer } from './hooks/useYouTubePlayer';
import { Music2 } from 'lucide-react';

function App() {
  const { currentVideoId, closePlayer } = useYouTubePlayer();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <Music2 className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-bold text-foreground">Music Finder</h1>
          </div>
          <p className="text-sm text-muted-foreground mt-1">
            Search across YouTube and music platforms
          </p>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-8">
          <UnifiedSearchBar />
          <SearchResults />
        </div>
      </main>

      <footer className="border-t border-border bg-card/30 py-6 mt-auto">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>
            © {new Date().getFullYear()} Music Finder. Built with love using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                typeof window !== 'undefined' ? window.location.hostname : 'music-finder'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>

      {currentVideoId && <YouTubePlayer videoId={currentVideoId} onClose={closePlayer} />}
    </div>
  );
}

export default App;
