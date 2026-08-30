export const aboutGalleryImages: string[] = Array.from(
  { length: 18 },
  (_, i) => `/about/gallery/gallery-${String(i + 1).padStart(2, "0")}.jpg`
);
