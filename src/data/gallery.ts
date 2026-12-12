// Pictures and videos for the "Från köket" section.
//
// How to add one:
//   1. Put the file in the  public/gallery/  folder (e.g. public/gallery/baklava.jpg)
//   2. Add a line below, e.g.
//        { type: "image", src: "/gallery/baklava.jpg", caption: "Nybakad baklava" },
//        { type: "video", src: "/gallery/kiflice.mp4", caption: "Så gör vi kiflice" },
//
// Tip: keep videos short and compressed (under ~20 MB) so they load fast on phones.

export type GalleryItem = {
  type: "image" | "video";
  src: string;
  caption?: string;
};

export const gallery: GalleryItem[] = [];
