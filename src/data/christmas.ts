// The Christmas cookie box: shown in the "Julkakor" section and in the moving band at the top.
// To hide everything Christmas after the holidays, set  christmas: false  in src/data/site.ts.
//
// Pictures live in  public/christmas/  (transparent .webp files).

import type { MenuItem } from "./menu";

export const christmasBox: MenuItem = {
  id: "bozikni-kolacinja",
  name: "Božikni puter kolačinja – miks 30 parčinja",
  description: "Hembakade smörkakor, en blandning av 30 st",
  price: 350,
  unit: "ask",
};

export const boxPhoto = "/christmas/box.webp";

// The cookies in the box. "alt" is read aloud by screen readers.
export const cookies = [
  { src: "/christmas/star.webp", alt: "Stjärnkaka med sylt och florsocker" },
  { src: "/christmas/tree.webp", alt: "Julgran med vit glasyr och nötter" },
  { src: "/christmas/thumbprint-apricot.webp", alt: "Kaka med aprikossylt" },
  { src: "/christmas/snowman.webp", alt: "Snögubbe med choklad och kokos" },
  { src: "/christmas/pistachio.webp", alt: "Pistagekaka med vit choklad" },
  { src: "/christmas/sandwich.webp", alt: "Fylld kaka med florsocker" },
  { src: "/christmas/thumbprint-berry.webp", alt: "Kaka med mörk sylt" },
  { src: "/christmas/smiley.webp", alt: "Smajliekaka doppad i choklad" },
];
