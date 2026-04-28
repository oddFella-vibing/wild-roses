import useSWRInfinite from "swr/infinite";

const fetcher = (url: string) =>
  fetch(url).then((res) => {
    if (!res.ok) throw new Error("Blocked");
    return res.json();
  });

export function useArtworks() {
  const getKey = (pageIndex: number, previousPageData: any) => {
    if (previousPageData && !previousPageData.data.length) return null;
    return `https://api.artic.edu/api/v1/artworks?page=${pageIndex + 1}&limit=20&fields=id,title,image_id,width,height,artist_display`;
  };

  const { data, size, setSize, error, isValidating } = useSWRInfinite(
    getKey,
    fetcher,
    {
      revalidateOnFocus: false,
      shouldRetryOnError: false,
      dedupingInterval: 10000, // Force a 10s wait between identical requests
    },
  );

  const artworks = data ? data.flatMap((p) => p.data) : [];
  const isLoading = isValidating;
  const isReachingEnd = data && data[data.length - 1]?.data.length < 20;

  return {
    artworks,
    setSize,
    size,
    isLoading,
    isReachingEnd,
    isError: !!error,
  };
}
