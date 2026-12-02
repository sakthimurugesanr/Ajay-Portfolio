'use client';

import { useEffect, useState } from 'react';
import { samplePalette } from '@/lib/palette';

export default function ArtworkDetails({ src }: { src: string }) {
  const [colors, setColors] = useState<string[] | null>(null);

  useEffect(() => {
    const image = new window.Image();
    image.onload = () => {
      const canvas = document.createElement('canvas');
      const scale = 96 / Math.max(image.naturalWidth, image.naturalHeight);
      canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
      const context = canvas.getContext('2d');

      try {
        if (!context) { setColors([]); return; }
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        setColors(samplePalette(context.getImageData(0, 0, canvas.width, canvas.height).data));
      } catch {
        setColors([]);
      }
    };
    image.onerror = () => setColors([]);
    image.src = src;

    return () => { image.onload = null; image.onerror = null; };
  }, [src]);

  return <div className="artwork-details">
    <div>
      <h3>Color palette</h3>
      {colors?.length ? <>
        <p>Approximate colors sampled from the exported artwork.</p>
        <ul className="palette-swatches" aria-label="Sampled hex colors">
          {colors.map(hex => <li key={hex}>
            <span className="palette-swatch" style={{ backgroundColor: hex }} aria-hidden="true" />
            <code>{hex}</code>
          </li>)}
        </ul>
      </> : <p role="status">{colors ? 'No colors could be sampled from this image.' : 'Sampling colors…'}</p>}
    </div>
    <a className="action" href={src} target="_blank" rel="noopener noreferrer">Open full-size image ↗</a>
  </div>;
}
