'use client';

import Image from 'next/image';
import { useState } from 'react';
import type { Artwork, getWorkCollections } from '@/lib/work';

import ArtworkDetails from './ArtworkDetails';
import ArtworkDialog from './ArtworkDialog';

type Collections = ReturnType<typeof getWorkCollections>;

function ArtworkGrid({ images, itemLabel, onOpen }: { images: Artwork[]; itemLabel: string; onOpen: (artwork: Artwork) => void }) {
  return <ul className="work-bento artwork-grid" data-story={itemLabel === 'story'}>
    {images.map(artwork => {
      const { src, title, category } = artwork;
      return <li className="project" key={src}>
        <button className="project-card" type="button" onClick={() => onOpen(artwork)}
          aria-haspopup="dialog" aria-label={`View ${title} details`}>
          <span className="project-visual">
            <Image src={src} alt={title} fill sizes="(max-width: 479px) 90vw, (max-width: 900px) 46vw, 30vw" />
            <span className="project-open" aria-hidden="true">↗</span>
          </span>
          <span className="project-meta"><strong>{title}</strong><span className="mono">{category}</span></span>
        </button>
      </li>;
    })}
  </ul>;
}

export default function PastWork({ collections }: { collections: Collections }) {
  const [selected, setSelected] = useState(collections[0]?.title);
  const collection = collections.find(item => item.title === selected) ?? collections[0];
  const [artwork, setArtwork] = useState<Artwork | null>(null);

  if (!collection) return null;

  return <section id="work" className="section work portfolio-work" aria-labelledby="work-title">
    <div id="past-work" className="wrap">
      <div className="section-heading"><h2 id="work-title">Design Portfolio</h2></div>
      <div className="work-filters" role="group" aria-label="Portfolio categories">
        {collections.map(item => (
          <button key={item.title} type="button" aria-pressed={collection.title === item.title}
            aria-controls="portfolio-artwork" onClick={() => setSelected(item.title)}>{item.title}</button>
        ))}
      </div>
      <div id="portfolio-artwork" aria-label={collection.title} role="region">
        {collection.images.length > 0 && <ArtworkGrid images={collection.images}
          itemLabel={collection.itemLabel} onOpen={setArtwork} />}
        {collection.series.map(series => (
          <section className="artwork-series" key={series.title}>
            <h3>{series.title}</h3>
            <ArtworkGrid images={series.images} itemLabel={collection.itemLabel} onOpen={setArtwork} />
          </section>
        ))}
      </div>
    </div>
    <ArtworkDialog open={Boolean(artwork)} label={artwork?.title ?? ''} onClose={() => setArtwork(null)}>
      {artwork && <>
        <div className="case-image"><Image src={artwork.src} alt={artwork.title} fill sizes="(max-width: 650px) 93vw, 1100px" /></div>
        <div className="case-copy">
          <h2>{artwork.title}</h2>
          <p className="mono">{artwork.category}</p>
          {artwork.brand && <p><strong>Brand</strong> {artwork.brand}</p>}
          <ArtworkDetails key={artwork.src} src={artwork.src} />
        </div>
      </>}
    </ArtworkDialog>
  </section>;
}
