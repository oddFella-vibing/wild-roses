import { useState } from "react";

export default function DetailOverlay({
  active,
  onClose,
}: {
  active: any;
  onClose: () => void;
}) {
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);

  if (!active) return null;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } =
      e.currentTarget.getBoundingClientRect();

    // Calculate mouse position relative to the container as a percentage
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;

    setZoomPos({ x, y });
  };
  return (
    <div className="fixed inset-0 bg-white z-100 flex animate-in fade-in duration-500 animate-archive-in ">
      {/* 1. CLOSE TRIGGER (Top Right of screen) */}
      <button
        onClick={onClose}
        className="absolute top-8 right-8 z-110 font-mono text-[10px] tracking-[0.2em] uppercase text-black opacity-80 hover:opacity-100 transition-all active:scale-95"
      >
        [ Return_to_Gallery ]
      </button>

      {/* 2. LEFT: THE IMAGE (ZOOMABLE) */}
      <div
        className="w-3/5 h-full relative overflow-hidden bg-black/2 flex items-center justify-center cursor-zoom-in"
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <img
          src={`https://www.artic.edu/iiif/2/${active.image_id}/full/1200,/0/default.jpg`}
          alt={active.title}
          style={{
            // The "Magic" happens here: origin moves with the mouse
            transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
          }}
          className="max-w-[85%] max-h-[85%] object-contain transition-transform duration-500 hover:scale-[2] active:scale-[2.5] origin-center"
        />
        <div className="absolute bottom-8 left-8 font-mono text-[8px] opacity-20 uppercase tracking-widest">
          Archival_Scan_v.01 // {active.id}
        </div>
      </div>

      {/* 3. RIGHT: THE DETAILS */}
      <div className="w-2/5 h-full border-l border-black/[0.05] p-6 md:p-16 flex flex-col justify-center space-y-12">
        <div className="space-y-4">
          <h2 className="md:text-5xl text-2xl text-black italic tracking-tighter leading-tight">
            {active.title}
          </h2>
          <div className="h-px w-12 bg-black/10" />
          <p className="font-mono text-[11px] uppercase tracking-widest text-black/60 leading-relaxed">
            {active.artist_display}
          </p>
        </div>

        <div className="space-y-6 pt-12 border-t border-black/[0.03]">
          <div className="grid grid-cols-2 gap-8">
            <aside>
              <h4 className="font-mono text-[9px] uppercase opacity-30 mb-2">
                Dimensions
              </h4>
              <p className="text-xs font-light">{active.dimensions || "N/A"}</p>
            </aside>
            <aside>
              <h4 className="font-mono text-[9px] uppercase opacity-30 mb-2">
                Medium
              </h4>
              <p className="text-xs font-light truncate">
                {active.medium_display || "N/A"}
              </p>
            </aside>
          </div>

          <p className="text-xs font-light leading-relaxed text-black/40 max-w-sm">
            This digital reproduction is provided by the Art Institute of
            Chicago Open Access collection.
          </p>
        </div>
      </div>
    </div>
  );
}
