/** Reveal a viewport in square tiles, spreading from the interaction point. */
export function pixelThemeFrames(width, height, originX, originY) {
  const size = Math.max(36, Math.ceil(Math.sqrt(width * height / 380)));
  const tiles = [];
  for (let y = 0; y < height; y += size) {
    for (let x = 0; x < width; x += size) {
      const distance = Math.hypot(x + size / 2 - originX, y + size / 2 - originY);
      tiles.push({
        score: distance + Math.random() * size * 5,
        path: `M${x},${y}h${size + .5}v${size + .5}h-${size + .5}Z`,
      });
    }
  }
  tiles.sort((a, b) => a.score - b.score);
  const frames = 24;
  return Array.from({ length: frames + 1 }, (_, frame) => ({
    clipPath: `path("${tiles.slice(0, Math.ceil(tiles.length * frame / frames)).map(tile => tile.path).join('') || 'M0,0Z'}")`,
    offset: frame / frames,
    easing: 'steps(1, end)',
  }));
}
