"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { AnimatedTypography } from "@/components/animated-typography";

const galleryItems = [
  { type: "video", src: "/video/Video1.mp4" },
  { type: "video", src: "/video/Video2.mp4" },
  { type: "video", src: "/video/Video3.mp4" },
  { type: "image", src: "/photos/pic1.jpeg" },
  { type: "image", src: "/photos/pic2.jpeg" },
  { type: "image", src: "/photos/pic3.jpeg" },
  { type: "image", src: "/photos/pic4.jpeg" },
  { type: "image", src: "/photos/pic5.jpeg" },
  { type: "image", src: "/photos/pic6.jpeg" },
  { type: "image", src: "/photos/pic7.jpeg" },
  // add more items here – pagination will handle it
];

const ITEMS_PER_PAGE = 6;

export function GallerySection() {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(galleryItems.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentItems = galleryItems.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  return (
    <section className="relative overflow-hidden bg-gray-50 py-24">
      {/* Background Typography */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <AnimatedTypography
          text="GALLERY"
          className="absolute -left-20 top-0 text-[15rem] font-extrabold uppercase tracking-tighter text-gray-200 opacity-80 sm:text-[20rem]"
        />
      </div>

      <div className="container relative z-10 mx-auto px-4">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center text-4xl font-bold sm:text-5xl"
        >
          Our{" "}
          <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
            Gallery
          </span>
        </motion.h2>

        {/* Gallery Grid */}
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {currentItems.map((item, index) => (
            <motion.div
              key={item.src}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="overflow-hidden rounded-2xl shadow-lg bg-black"
            >
              {item.type === "image" ? (
                <Image
                  src={item.src}
                  alt="Gallery item"
                  width={600}
                  height={400}
                  className="h-full w-full object-cover"
                />
              ) : (
                <video
                  src={item.src}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="h-full w-full object-cover"
                />
              )}
            </motion.div>
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-12 flex justify-center gap-2">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={`h-10 w-10 rounded-full font-medium transition ${
                  currentPage === i + 1
                    ? "bg-primary text-white"
                    : "bg-white text-gray-700 hover:bg-gray-200"
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
