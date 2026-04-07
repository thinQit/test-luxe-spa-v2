'use client';

import Image from "next/image";

interface GalleryItem {
  src: string;
  caption: string;
}

interface GalleryMasonryProps {
  images?: GalleryItem[];
}

export default function GalleryMasonry({
  images = [
    { src: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577199/site-images/beauty-salon/13714797.jpg", caption: "Calming treatment suite" },
    { src: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577224/site-images/beauty-salon/14612735.jpg", caption: "Botanical facial ritual" },
    { src: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577174/site-images/beauty-salon/10775084.jpg", caption: "Luxury body therapy" },
    { src: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577181/site-images/beauty-salon/11169551.jpg", caption: "Relaxation lounge" },
  ],
}: Partial<GalleryMasonryProps>) {
  return (
    <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
      {images.map((item) => (
        <figure key={item.src} className="group relative mb-4 overflow-hidden rounded-xl">
          <Image src={item.src} alt={item.caption} width={900} height={1200} className="w-full object-cover transition-transform duration-500 group-hover:scale-105" unoptimized />
          <figcaption className="absolute inset-x-0 bottom-0 translate-y-full bg-black/45 p-3 text-sm text-white transition-transform duration-300 group-hover:translate-y-0">
            {item.caption}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
