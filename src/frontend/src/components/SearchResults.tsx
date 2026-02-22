import { Play, Music } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useUnifiedSearch } from '../hooks/useUnifiedSearch';
import { useYouTubePlayer } from '../hooks/useYouTubePlayer';
import { Alert, AlertDescription } from '@/components/ui/alert';

export function SearchResults() {
  const { results, isLoading, error } = useUnifiedSearch();
  const { playVideo } = useYouTubePlayer();

  if (error) {
    return (
      <Alert variant="destructive">
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    );
  }

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[...Array(6)].map((_, i) => (
          <Card key={i} className="animate-pulse">
            <CardContent className="p-4">
              <div className="flex gap-4">
                <div className="w-32 h-24 bg-muted rounded-md" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-muted rounded w-3/4" />
                  <div className="h-3 bg-muted rounded w-1/2" />
                  <div className="h-3 bg-muted rounded w-1/4" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (results.length === 0) {
    return (
      <div className="text-center py-12">
        <Music className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-foreground mb-2">
          No results yet
        </h3>
        <p className="text-muted-foreground">
          Search for your favorite songs and music videos
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-foreground">
          Search Results ({results.length})
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {results.map((result) => (
          <Card
            key={result.id}
            className="group hover:shadow-lg transition-all duration-200 cursor-pointer"
            onClick={() => {
              if (result.videoId) {
                playVideo(result.videoId);
              }
            }}
          >
            <CardContent className="p-4">
              <div className="flex gap-4">
                <div className="relative shrink-0">
                  <img
                    src={result.thumbnail}
                    alt={result.title}
                    className="w-32 h-24 object-cover rounded-md"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-md">
                    <Play className="h-8 w-8 text-white" fill="white" />
                  </div>
                </div>

                <div className="flex-1 min-w-0 space-y-2">
                  <div className="flex items-start gap-2">
                    <h3 className="font-semibold text-foreground line-clamp-2 flex-1">
                      {result.title}
                    </h3>
                  </div>

                  <p className="text-sm text-muted-foreground line-clamp-1">
                    {result.artist}
                  </p>

                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="text-xs">
                      <img
                        src="/assets/generated/youtube-icon.dim_64x64.png"
                        alt="YouTube"
                        className="w-3 h-3 mr-1"
                      />
                      {result.platform}
                    </Badge>
                  </div>

                  <Button
                    size="sm"
                    className="w-full mt-2"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (result.videoId) {
                        playVideo(result.videoId);
                      }
                    }}
                  >
                    <Play className="h-4 w-4 mr-2" />
                    Play Video
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
