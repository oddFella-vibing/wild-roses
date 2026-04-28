"use client";
import { Artwork } from "@/app/types";
import { useUIStore } from "@/app/store/useUIStore";

export default function GridItem({ art }: { art: Artwork }) {
  const setActiveArtwork = useUIStore((s) => s.setActiveArtwork);
  const setMode = useUIStore((s) => s.setMode);

  // Requesting 200px width specifically for the small grid items
  const thumbUrl = `https://www.artic.edu/iiif/2/${art.image_id}/full/400,/0/default.jpg`;

  return (
    <div
      className="break-inside-avoid mb-2 cursor-crosshair group relative overflow-hidden"
      onMouseEnter={() => setActiveArtwork(art)}
      onClick={() => setMode("DETAIL")}
    >
      <img
        src={thumbUrl}
        alt=""
        loading="lazy"
        className="w-full h-auto transition-all 
                opacity-0 duration-1000
                    group-hover:contrast-100 group-hover:scale-102"
        onLoad={(e) => e.currentTarget.classList.remove("opacity-0")}
      />

      {/* Subtle border overlay for definition */}
      <div className="absolute inset-0 border border-white/0 group-hover:border-white/10 pointer-events-none transition-colors" />
    </div>
  );
}
