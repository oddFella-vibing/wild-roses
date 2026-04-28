import { create } from "zustand";
import { UIState, AppMode, Artwork } from "../types";

export const useUIStore = create<UIState>((set) => ({
  mode: "GRID",
  activeArtwork: null,
  setMode: (mode: AppMode) => set({ mode }),
  setActiveArtwork: (activeArtwork: Artwork) => set({ activeArtwork }),
  reset: () => set({ mode: "GRID", activeArtwork: null }),
}));
