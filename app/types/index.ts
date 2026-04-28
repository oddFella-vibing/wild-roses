export interface Artwork {
  id: number;
  title: string;
  image_id: string;
  width: number;
  height: number;
  artist_display: string;
  // We can add more specific museum fields later
}

export type AppMode = "GRID" | "DETAIL" | "MACRO";

export interface UIState {
  mode: AppMode;
  activeArtwork: Artwork | null;
  setMode: (mode: AppMode) => void;
  setActiveArtwork: (art: Artwork) => void;
  reset: () => void;
}
