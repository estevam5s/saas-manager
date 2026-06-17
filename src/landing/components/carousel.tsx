"use client";

import Image from "next/image";

import * as motion from "motion/react-m";

export default function Carousel({
  images,
  itemWidth = 40,
  itemHeight = 40,
  spacing = 60,
}: {
  images: string[];
  itemWidth?: number;
  itemHeight?: number;
  spacing?: number;
}) {
  return (
    <div className="relative h-full w-full overflow-hidden">
      <div className="absolute top-0 left-0 z-20 h-full w-16 bg-gradient-to-r from-secondary to-transparent" />
      <div className="absolute top-0 right-0 z-20 h-full w-16 bg-gradient-to-l from-secondary to-transparent" />

      <motion.div
        className="flex h-fit space-x-0"
        animate={{
          x: `-${(itemWidth + spacing) * images.length - itemWidth / 2}px`,
        }}
        transition={{
          duration: 15, // Adjust speed as needed
          repeat: Infinity, // Infinite repeat
          ease: "linear", // Constant speed
          delay: 0.5,
        }}
      >
        {images.map((img, index) => (
          <Image
            src={img}
            alt={`Image ${index + 1}`}
            width={50}
            height={50}
            key={index}
            style={{
              width: `${itemWidth}px`,
              height: `${itemHeight}px`,
              marginLeft: `${spacing}px`,
            }}
            className="h-20 w-full"
          />
        ))}
        {images.map((img, index) => (
          <Image
            src={img}
            alt={`Image ${index + 1}`}
            width={50}
            height={50}
            key={index}
            style={{
              width: `${itemWidth}px`,
              height: `${itemWidth}px`,
              marginLeft: `${spacing}px`,
            }}
            className="h-full w-full"
          />
        ))}
      </motion.div>
    </div>
  );
}
