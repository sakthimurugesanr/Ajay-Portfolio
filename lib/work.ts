import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { artworkLabels, carouselLabels, reelLabels } from './work-labels';

const assetsRoot = join(process.cwd(), 'public', 'assets');
const collections = [
  { title: 'Campaign Posters', folder: "Poster's-", directory: 'Poster_s', itemLabel: 'poster' },
  { title: 'Advertising & Promotions', folder: "Ads Poster's-", directory: 'Ads Poster_s', itemLabel: 'poster' },
  { title: 'Festivals & Observances', folder: "Celebration Poster's-", directory: 'Celebration Poster_s', itemLabel: 'poster' },
  { title: 'Social Media Carousels', folder: "Carousel Poster's-", directory: 'Carousel Poster_s', itemLabel: 'slide' },
  { title: 'Instagram Stories', folder: "Storie's (Instagram)-", directory: 'Storie_s (Instagram)', itemLabel: 'story' },
];

const order = new Intl.Collator('en', { numeric: true });

function entries(parts: string[]) {
  const path = join(assetsRoot, ...parts);
  return existsSync(path) ? readdirSync(path, { withFileTypes: true }) : [];
}

function archivePath(parent: string[], prefix: string, directory: string) {
  const archive = entries(parent).find(entry => entry.isDirectory() && entry.name.startsWith(prefix));
  return archive ? [...parent, archive.name, directory] : null;
}

function assetUrl(parts: string[], name: string) {
  return '/assets/' + [...parts, name].map(encodeURIComponent).join('/');
}

function files(parts: string[], extension: RegExp) {
  return entries(parts)
    .filter(entry => entry.isFile() && extension.test(entry.name))
    .sort((a, b) => order.compare(a.name, b.name));
}

export type Artwork = { src: string; title: string; category: string; brand?: string };

function images(parts: string[], collection: string, series?: string): Artwork[] {
  const carousel = series ? carouselLabels[series] : undefined;
  return files(parts, /\.(jpe?g|png|webp)$/i).map((entry, index) => {
    const slide = Number(entry.name.split('.')[0]);
    const [title, category, brand] = artworkLabels[entry.name] ?? [
      carousel?.slides[slide - 1] ?? `${series ?? collection} — ${index + 1}`,
      carousel?.category ?? collection,
      carousel?.brand,
    ];
    return { src: assetUrl(parts, entry.name), title, category, brand };
  });
}

export function getWorkCollections() {
  return collections.flatMap(({ title, folder, directory, itemLabel }) => {
    const parts = archivePath(itemLabel === 'story' ? [] : ['works'], folder, directory);
    if (!parts) return [];

    const subfolders = entries(parts)
      .filter(entry => entry.isDirectory())
      .sort((a, b) => order.compare(a.name, b.name));

    return [{ title, itemLabel, images: images(parts, title), series: subfolders.map(entry => ({
      title: entry.name === 'Color Psychology' ? 'Colour Psychology' : entry.name,
      images: images([...parts, entry.name], title, entry.name),
    })) }];
  });
}

export function getReels() {
  const parts = archivePath([], "Videos (Reel's)-", 'Videos (Reel_s)');
  if (!parts) return [];

  return files(parts, /\.mp4$/i).map(entry => {
    const filename = entry.name.replace(/\s+/g, ' ');
    const [title, brand] = reelLabels[filename] ?? [filename.slice(0, -4).replaceAll('_', ' ')];
    const slug = entry.name.slice(0, -4).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const poster = `/media/reel-posters/${slug}.webp`;
    return {
      title,
      brand,
      src: assetUrl(parts, entry.name),
      poster: existsSync(join(process.cwd(), 'public', poster)) ? poster : undefined,
    };
  });
}
