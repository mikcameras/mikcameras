export const FALLBACK_CATEGORY_IMAGES: Record<string, string> = {
  lenses: '/products/lenses-1.jpg',
  dslr: '/products/dslr-1.jpg',
  mirrorless: '/products/dslr-2.jpg',
  drones: '/products/drones-1.jpg',
  tripods: '/products/tripods-1.jpg',
  lighting: '/products/lighting-1.jpg',
  bags: '/products/bags-1.jpg',
  audio: '/products/audio-1.jpg',
  gimbals: '/products/drones-2.jpg',
  accessories: '/products/dslr-4.jpg',
};

export function getFallbackProductImage(category?: string): string {
  return (category && FALLBACK_CATEGORY_IMAGES[category]) || FALLBACK_CATEGORY_IMAGES.dslr;
}
