import { useEffect, useState } from "react";

export function useImage(src?: string) {
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);

  useEffect(() => {
    if (!src) return;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = src;
    const handleLoad = () => {
      setImage(img);
      setLoadedSrc(src);
    };
    img.addEventListener("load", handleLoad);
    return () => img.removeEventListener("load", handleLoad);
  }, [src]);

  if (!src) return null;
  return loadedSrc === src ? image : null;
}
