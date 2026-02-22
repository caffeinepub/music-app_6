import type { YouTubeSearchResponse, YouTubeVideo } from '../types/youtube';
import type { UnifiedSearchResult } from '../types/search';

const API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY || '';
const BASE_URL = 'https://www.googleapis.com/youtube/v3';

export async function searchYouTube(query: string): Promise<UnifiedSearchResult[]> {
  if (!API_KEY) {
    throw new Error(
      'YouTube API key not configured. Please add VITE_YOUTUBE_API_KEY to your environment variables.'
    );
  }

  const params = new URLSearchParams({
    part: 'snippet',
    q: query,
    type: 'video',
    maxResults: '20',
    key: API_KEY,
    videoCategoryId: '10', // Music category
  });

  const response = await fetch(`${BASE_URL}/search?${params.toString()}`);

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(
      errorData.error?.message || `YouTube API error: ${response.status}`
    );
  }

  const data: YouTubeSearchResponse = await response.json();

  return data.items.map((item) => ({
    id: item.id.videoId,
    title: item.snippet.title,
    artist: item.snippet.channelTitle,
    thumbnail: item.snippet.thumbnails.medium.url,
    platform: 'YouTube',
    videoId: item.id.videoId,
    description: item.snippet.description,
    publishedAt: item.snippet.publishedAt,
  }));
}
