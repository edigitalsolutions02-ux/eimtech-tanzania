import { useEffect, useState } from 'react';
import {
  extractMediaId,
  getCachedMediaObjectUrl,
  getMediaObjectUrl,
  isMediaUri,
} from '../utils/mediaDb';

/**
 * Resolves either a standard URL/asset path or a `media:<id>` IndexedDB URI
 * into a crisp full-resolution Object URL (zero resizing, zero compression).
 */
export function useResolvedMediaUrl(src?: string | null): string {
  const [resolved, setResolved] = useState<string>(() => {
    if (!src) return '';
    if (!isMediaUri(src)) return src;
    return getCachedMediaObjectUrl(extractMediaId(src)) ?? '';
  });

  useEffect(() => {
    if (!src) {
      setResolved('');
      return;
    }
    if (!isMediaUri(src)) {
      setResolved(src);
      return;
    }
    const id = extractMediaId(src);
    const cached = getCachedMediaObjectUrl(id);
    if (cached) {
      setResolved(cached);
      return;
    }
    let cancelled = false;
    getMediaObjectUrl(id)
      .then((url) => {
        if (!cancelled && url) setResolved(url);
      })
      .catch(() => {
        if (!cancelled) setResolved('');
      });
    return () => {
      cancelled = true;
    };
  }, [src]);

  return resolved;
}

interface MediaImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src?: string;
}

/**
 * Drop-in replacement for <img> that seamlessly renders full-resolution original
 * images uploaded through the WordPress-style Media Library.
 */
export function MediaImage({ src, alt, ...rest }: MediaImageProps) {
  const resolved = useResolvedMediaUrl(src);
  if (!resolved) return null;
  return <img src={resolved} alt={alt ?? ''} decoding="async" {...rest} />;
}
