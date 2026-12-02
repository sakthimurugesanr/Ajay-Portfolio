export function samplePalette(pixels: Uint8ClampedArray | Uint8Array) {
  const buckets = new Map<number, { count: number; red: number; green: number; blue: number }>();
  for (let index = 0; index < pixels.length; index += 4) {
    if (pixels[index + 3] < 200) continue;
    const [red, green, blue] = [pixels[index], pixels[index + 1], pixels[index + 2]];
    const key = (red >> 5) * 64 + (green >> 5) * 8 + (blue >> 5);
    const bucket = buckets.get(key) ?? { count: 0, red: 0, green: 0, blue: 0 };
    bucket.count += 1;
    bucket.red += red;
    bucket.green += green;
    bucket.blue += blue;
    buckets.set(key, bucket);
  }

  const colors: number[][] = [];
  for (const { count, red, green, blue } of [...buckets.values()].sort((a, b) => b.count - a.count)) {
    const channels = [red, green, blue].map(total => Math.round(total / count));
    if (colors.some(color => Math.hypot(...channels.map((value, index) => value - color[index])) < 52)) continue;
    colors.push(channels);
    if (colors.length === 5) break;
  }

  return colors.map(color => '#' + color.map(value => value.toString(16).padStart(2, '0')).join('').toUpperCase());
}
