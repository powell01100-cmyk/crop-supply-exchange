import { useEffect, useState } from "react";
import { sampleListings, type Listing } from "./data";

export function useListings() {
  const [extra, setExtra] = useState<Listing[]>([]);
  useEffect(() => {
    try {
      const s = localStorage.getItem("listings");
      if (s) setExtra(JSON.parse(s) as Listing[]);
    } catch {}
  }, []);
  const addListing = (l: Listing) => {
    const next = [l, ...extra];
    setExtra(next);
    localStorage.setItem("listings", JSON.stringify(next));
  };
  return { listings: [...extra, ...sampleListings], addListing };
}
