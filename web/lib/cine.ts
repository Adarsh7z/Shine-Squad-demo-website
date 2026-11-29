// The graded photo set written by `npm run images` into /images/cine.
// Build stills are 4:3 crops at their native size (two wide banners); the owner's portrait store photos are 480 and 708 px.

const SETS = {
  // build stills from the Car Jewel YouTube channel (text overlays cropped away)
  i20: { size: [672, 504], widths: [480, 672] },
  xuv700: { size: [960, 720], widths: [480, 828, 960] },
  thar: { size: [1190, 263], widths: [480, 828, 1190] },
  'thar-m': { size: [390, 292], widths: [390] },
  vitara: { size: [960, 720], widths: [480, 828, 960] },
  showroom: { size: [1280, 551], widths: [480, 828, 1280] },
  harrier: { size: [547, 410], widths: [480, 547] },
  porsche: { size: [480, 504], widths: [480] },
  // the owner's own store photos
  'storefront-sign': { size: [708, 658], widths: [480, 708] },
  'audio-shelf': { size: [708, 849], widths: [480, 708] },
  'seat-covers-wall': { size: [708, 849], widths: [480, 708] },
  'alloy-wheels-wall': { size: [708, 849], widths: [480, 708] },
  'lighting-shelf': { size: [708, 849], widths: [480, 708] },
  'care-products': { size: [708, 849], widths: [480, 708] },
} as const;

export type CineName = keyof typeof SETS;

/** src, srcSet and intrinsic size for one graded photo. */
export function cine(name: CineName) {
  const { size, widths } = SETS[name];
  const ws = widths as readonly number[];
  return {
    src: `/images/cine/${name}-${ws[ws.length - 1]}.webp`,
    srcSet: ws.map((w) => `/images/cine/${name}-${w}.webp ${w}w`).join(', '),
    width: size[0],
    height: size[1],
  };
}
