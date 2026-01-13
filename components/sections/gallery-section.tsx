"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { AnimatedTypography } from "@/components/animated-typography";

const galleryItems = [
  { type: "video", src: "/videos/video-1.mp4" },
  { type: "video", src: "/videos/video-2.mp4" },
  { type: "image", src: "/modern-tech-team.png" },
  { type: "image", src: "/gallery/1.jpg" },
  { type: "image", src: "/gallery/2.jpg" },
  { type: "image", src: "/gallery/3.jpg" },
  { type: "image", src: "/gallery/4.jpg" },
  { type: "image", src: "/gallery/5.jpg" },
];

export function GallerySection() {
  return (
    <section className="relative overflow-hidden bg-gray-50 py-24">
      {/* 🔤 Large Background Typography (MATCHES OTHER SECTIONS) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <AnimatedTypography
          text="GALLERY"
          className="absolute -left-20 top-0 text-[15rem] font-extrabold uppercase leading-none tracking-tighter text-gray-200 opacity-80 sm:text-[20rem]"
        />
      </div>

      <div className="container relative z-10 mx-auto px-4">
        {/* Foreground Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl"
        >
          Our{" "}
          <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
            Gallery
          </span>
        </motion.h2>

        {/* Gallery Grid */}
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {galleryItems.map((item, index) => (
            <motion.div
              key={item.src}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="overflow-hidden rounded-2xl shadow-lg bg-black"
            >
              {item.type === "image" ? (
                <Image
                  src={item.src}
                  alt={`Gallery item ${index + 1}`}
                  width={600}
                  height={400}
                  className="h-full w-full object-cover"
                />
              ) : (
                <video
                  src={item.src}
                  controls
                  muted
                  playsInline
                  className="h-full w-full object-cover"
                />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
