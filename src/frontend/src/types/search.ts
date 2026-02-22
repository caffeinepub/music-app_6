export interface UnifiedSearchResult {
  id: string;
  title: string;
  artist: string;
  thumbnail: string;
  platform: 'YouTube' | 'Other';
  videoId?: string;
  description?: string;
  publishedAt?: string;
}
