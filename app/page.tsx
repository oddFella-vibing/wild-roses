"use client";
import { useArtworks } from "@/app/hooks/useArtworks";
import { useUIStore } from "@/app/store/useUIStore";
import { useEffect, useState } from "react";
import GridItem from "@/app/components/GridItem";
import { useInfiniteScroll } from "@/app/hooks/useInfiniteScroll";
import DetailOverlay from "./components/DetailOverlay";

export default function MuseumTerminal() {
  const {
    artworks,
    setSize,
    size,
    isLoading,
    isReachingEnd = false,
  } = useArtworks();
  const { activeArtwork, setActiveArtwork, mode, setMode } = useUIStore();

  // State for the adaptive background
  const [bgColor, setBgColor] = useState("rgba(245, 245, 245, 1)");

  useEffect(() => {
    if (artworks.length > 0 && !activeArtwork) {
      setActiveArtwork(artworks[0]);
    }
  }, [artworks, activeArtwork, setActiveArtwork]);

  // Color Extractor: Runs whenever the hero image changes
  useEffect(() => {
    if (!activeArtwork?.image_id) return;

    const img = new Image();
    img.crossOrigin = "Anonymous";
    // We sample a tiny 200px version for instant processing
    img.src = `https://www.artic.edu/iiif/2/${activeArtwork.image_id}/full/200,/0/default.jpg`;

    img.onload = () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      canvas.width = 1;
      canvas.height = 1;
      // Draw the whole image into 1 pixel to get the average color
      ctx?.drawImage(img, 0, 0, 1, 1);
      const pixel = ctx?.getImageData(0, 0, 1, 1).data;
      if (pixel) {
        // Using a low alpha (0.1) keeps the "Godly" white vibe while tinting it
        setBgColor(`rgba(${pixel[0]}, ${pixel[1]}, ${pixel[2]}, 0.1)`);
      }
    };
  }, [activeArtwork]);

  const sentinelRef = useInfiniteScroll(
    () => setSize(size + 1),
    isLoading,
    isReachingEnd,
  );

  return (
    <main className="h-screen w-screen overflow-hidden grid grid-cols-2 transition-colors duration-1000 ease-in-out">
      {/* LEFT: THE HERO */}
      <section className="relative flex items-center justify-center ">
        {activeArtwork && (
          <img
            key={activeArtwork.id}
            src={`https://www.artic.edu/iiif/2/${activeArtwork.image_id}/full/800,/0/default.jpg`}
            alt={activeArtwork.title}
            className="max-w-full max-h-full blur-md object-contain shadow-[0_40px_100px_-20px_rgba(0,0,0,0.2)] animate-in fade-in ease-in-out zoom-in-95 duration-200 opacity-0"
            onLoad={(e) => {
    e.currentTarget.classList.remove('opacity-0', 'blur-md', 'scale-95');
  }}
          />
        )}
      </section>

      {/* RIGHT: THE WALL */}
      <section className="overflow-y-auto p-4 no-scrollbar border-l border-black/[0.03]">
        <div className="columns-2 lg:columns-3 gap-4">
          {artworks.map((art) => (
            <GridItem key={art.id} art={art} />
          ))}
        </div>

        <div
          ref={sentinelRef}
          className="h-20 w-full flex items-center justify-center "
        >
          {isLoading && (
            <div className="w-1.5 h-1.5 bg-black/20 animate-ping rounded-full" />
          )}
        </div>
      </section>

      {mode === "DETAIL" && (
        <DetailOverlay active={activeArtwork} onClose={() => setMode("GRID")} />
      )}
    </main>
  );
}
