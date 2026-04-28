import { useEffect, useRef } from "react";

export function useInfiniteScroll(
  callback: () => void,
  isLoading: boolean,
  isReachingEnd: boolean,
) {
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // We create the observer NO MATTER WHAT.
    // If we return early, the observer never gets attached.
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting) {
          console.log(
            "👀 Sentinel in view. isLoading:",
            isLoading,
            "isReachingEnd:",
            isReachingEnd,
          );

          if (!isLoading && !isReachingEnd) {
            console.log("TRIGGERING CALLBACK");
            callback();
          } else {
            console.log(
              " TRIGGER BLOCKED (Wait for previous load to finish)",
            );
          }
        }
      },
      { rootMargin: "100px" }, // Smaller margin to prevent accidental double-triggers
    );

    const currentSentinel = sentinelRef.current;
    if (currentSentinel) {
      observer.observe(currentSentinel);
    }

    return () => {
      if (currentSentinel) observer.disconnect();
    };
  }, [callback, isLoading, isReachingEnd]); // Re-run when status changes

  return sentinelRef;
}
