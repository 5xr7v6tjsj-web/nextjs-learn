import type { StaticImageData } from "next/image";

import img1 from "./photos/1.jpg";
import img2 from "./photos/2.jpg";
import img3 from "./photos/3.jpg";
import img4 from "./photos/4.jpg";
import img5 from "./photos/5.jpg";
import img6 from "./photos/6.jpg";
import img7 from "./photos/7.jpg";

interface wallpaperImage {
  id: string;
  name: string;
  src: StaticImageData | string;
  alt: string;
}

const wallpapersImages: wallpaperImage[] = [
  { id: "1", name: "Wallpaper 1", src: img1, alt: "Wallpaper 1" },
  { id: "2", name: "Wallpaper 2", src: img2, alt: "Wallpaper 2" },
  { id: "3", name: "Wallpaper 3", src: img3, alt: "Wallpaper 3" },
  { id: "4", name: "Wallpaper 4", src: img4, alt: "Wallpaper 4" },
  { id: "5", name: "Wallpaper 5", src: img5, alt: "Wallpaper 5" },
  { id: "6", name: "Wallpaper 6", src: img6, alt: "Wallpaper 6" },
  { id: "7", name: "Wallpaper 7", src: img7, alt: "Wallpaper 7" },
];

export default wallpapersImages;
export type { wallpaperImage as wallpaper };
