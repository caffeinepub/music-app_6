import { create } from 'zustand';

interface YouTubePlayerState {
  currentVideoId: string | null;
  playVideo: (videoId: string) => void;
  closePlayer: () => void;
}

export const useYouTubePlayer = create<YouTubePlayerState>((set) => ({
  currentVideoId: null,
  playVideo: (videoId: string) => set({ currentVideoId: videoId }),
  closePlayer: () => set({ currentVideoId: null }),
}));
