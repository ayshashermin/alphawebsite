"use client";

import type React from "react";

import { useState, useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import {
  Play,
  Pause,
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  AlertCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";

type MediaItem = {
  id: string;
  type: "image" | "video";
  src: string;
  thumbnail?: string;
  alt?: string;
  caption?: string;
};

interface GallerySectionProps {
  title?: string;
  subtitle?: string;
  items: MediaItem[];
}

export function GallerySection({
  title = "Our Gallery",
  subtitle,
  items,
}: GallerySectionProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [visibleItems, setVisibleItems] = useState<boolean[]>(
    Array(items.length).fill(false)
  );
  const [videoErrors, setVideoErrors] = useState<Record<string, boolean>>({});

  const videoRef = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });

  // Create refs for each gallery item
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Set up the refs array
  useEffect(() => {
    itemRefs.current = itemRefs.current.slice(0, items.length);

    // Create an intersection observer to track which items are visible
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = itemRefs.current.findIndex(
            (ref) => ref === entry.target
          );
          if (index !== -1) {
            setVisibleItems((prev) => {
              const newState = [...prev];
              newState[index] = entry.isIntersecting;
              return newState;
            });
          }
        });
      },
      { threshold: 0.2, rootMargin: "0px" }
    );

    // Observe all item refs
    itemRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => {
      itemRefs.current.forEach((ref) => {
        if (ref) observer.unobserve(ref);
      });
    };
  }, [items.length]);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  const openLightbox = (index: number) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    document.body.style.overflow = "auto";
    if (videoRef.current) {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const goToPrevious = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      setIsPlaying(false);
    }
    setCurrentIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
  };

  const goToNext = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      setIsPlaying(false);
    }
    setCurrentIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1));
  };

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        // Try to play and handle any errors
        const playPromise = videoRef.current.play();
        if (playPromise !== undefined) {
          playPromise
            .then(() => {
              setIsPlaying(true);
            })
            .catch((error) => {
              console.error("Error playing video:", error);
              setIsPlaying(false);
              setVideoErrors({
                ...videoErrors,
                [items[currentIndex].id]: true,
              });
            });
        }
      }
    }
  };

  // Handle video errors
  const handleVideoError = (id: string) => {
    setVideoErrors((prev) => ({ ...prev, [id]: true }));
  };

  // Handle keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (lightboxOpen) {
      switch (e.key) {
        case "ArrowLeft":
          goToPrevious();
          break;
        case "ArrowRight":
          goToNext();
          break;
        case "Escape":
          closeLightbox();
          break;
        case " ": // Space bar
          if (
            items[currentIndex].type === "video" &&
            !videoErrors[items[currentIndex].id]
          ) {
            togglePlay();
          }
          break;
        default:
          break;
      }
    }
  };

  // Add this effect to handle video autoplay when the current index changes in lightbox
  useEffect(() => {
    if (
      lightboxOpen &&
      items[currentIndex].type === "video" &&
      videoRef.current &&
      !videoErrors[items[currentIndex].id]
    ) {
      // Try to play the video automatically
      const playPromise = videoRef.current.play();

      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
          })
          .catch((error) => {
            console.error("Error playing video:", error);
            setIsPlaying(false);
            setVideoErrors({ ...videoErrors, [items[currentIndex].id]: true });
          });
      }
    }
  }, [currentIndex, lightboxOpen, items, videoErrors]);

  return (
    <section
      ref={sectionRef}
      className="bg-white py-16 md:py-24"
      onKeyDown={handleKeyDown}
      tabIndex={lightboxOpen ? 0 : -1}
    >
      <div className="container mx-auto px-4">
        <motion.div
          className="mx-auto mb-12 max-w-3xl text-center"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.h2
            className="mb-4 text-3xl font-bold text-gray-900"
            variants={itemVariants}
          >
            {title}
          </motion.h2>
          {subtitle && (
            <motion.p className="text-lg text-gray-600" variants={itemVariants}>
              {subtitle}
            </motion.p>
          )}
        </motion.div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {items.map((item, index) => (
            <div
              key={item.id}
              ref={(el) => {
                itemRefs.current[index] = el;
              }}
              className={cn(
                "group relative overflow-hidden rounded-lg shadow-md transition-all duration-300 hover:shadow-xl",
                // Make the first two items (videos) larger
                index < 2 ? "sm:col-span-2 md:col-span-2 lg:col-span-2" : "",
                // Make the first video span the full width on small screens
                index === 0 ? "md:col-span-3 lg:col-span-2" : "",
                // Make the second video span the remaining width
                index === 1 ? "md:col-span-3 lg:col-span-2" : "",
                // Make all images the same size
                index >= 2 ? "sm:col-span-1 md:col-span-1 lg:col-span-1" : ""
              )}
            >
              <motion.div
                initial="hidden"
                animate={visibleItems[index] ? "visible" : "hidden"}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.6, delay: index * 0.1 },
                  },
                }}
                className="h-full w-full"
              >
                {item.type === "image" ? (
                  <img
                    src={item.src || "/placeholder.svg"}
                    alt={item.alt || `Gallery image ${index + 1}`}
                    className="h-full w-full cursor-pointer object-cover transition-transform duration-500 group-hover:scale-105"
                    onClick={() => openLightbox(index)}
                  />
                ) : (
                  <div
                    className="relative h-full w-full cursor-pointer"
                    onClick={() => openLightbox(index)}
                  >
                    <video
                      src={item.src}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      autoPlay
                      muted
                      loop
                      playsInline
                      onError={() => handleVideoError(item.id)}
                    >
                      <source src={item.src} type="/videos/video-1.mp4" />
                      Your browser does not support the video tag.
                    </video>
                    <div className="absolute inset-0 flex items-center justify-center bg-black/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-black/50 text-white transition-transform duration-300 group-hover:scale-110">
                        <Play className="h-8 w-8" />
                      </div>
                    </div>
                  </div>
                )}

                {item.caption && (
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <p className="text-sm font-medium text-white">
                      {item.caption}
                    </p>
                  </div>
                )}

                <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <button
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-gray-900 shadow-lg transition-transform duration-300 hover:scale-110"
                    onClick={() => openLightbox(index)}
                    aria-label="View larger"
                  >
                    <Maximize2 className="h-5 w-5" />
                  </button>
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm">
          <div className="relative mx-auto max-h-[90vh] max-w-[90vw]">
            {/* Close button */}
            <button
              className="absolute -right-12 -top-12 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
              onClick={closeLightbox}
              aria-label="Close lightbox"
            >
              <X className="h-6 w-6" />
            </button>

            {/* Navigation buttons */}
            <button
              className="absolute left-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
              onClick={goToPrevious}
              aria-label="Previous image"
            >
              <ChevronLeft className="h-8 w-8" />
            </button>

            <button
              className="absolute right-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
              onClick={goToNext}
              aria-label="Next image"
            >
              <ChevronRight className="h-8 w-8" />
            </button>

            {/* Media content */}
            <div className="flex items-center justify-center">
              {items[currentIndex].type === "image" ? (
                <img
                  src={items[currentIndex].src || "/placeholder.svg"}
                  alt={
                    items[currentIndex].alt ||
                    `Gallery image ${currentIndex + 1}`
                  }
                  className="max-h-[80vh] max-w-full object-contain"
                />
              ) : videoErrors[items[currentIndex].id] ? (
                // Show error state if video failed to load
                <div className="flex flex-col items-center justify-center rounded-lg bg-gray-900 p-8 text-white">
                  <AlertCircle className="mb-4 h-16 w-16 text-red-500" />
                  <h3 className="mb-2 text-xl font-bold">Video Unavailable</h3>
                  <p className="text-center text-gray-300">
                    Sorry, this video cannot be played. It may be unavailable or
                    in an unsupported format.
                  </p>
                  {items[currentIndex].thumbnail && (
                    <img
                      src={items[currentIndex].thumbnail || "/placeholder.svg"}
                      alt={
                        items[currentIndex].alt ||
                        `Video thumbnail ${currentIndex + 1}`
                      }
                      className="mt-6 max-h-[50vh] max-w-full rounded-lg object-contain opacity-60"
                    />
                  )}
                </div>
              ) : (
                <div className="relative">
                  <video
                    ref={videoRef}
                    src={items[currentIndex].src}
                    className="max-h-[80vh] max-w-full"
                    controls={false}
                    autoPlay
                    onPlay={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                    onEnded={() => setIsPlaying(false)}
                    onError={() => handleVideoError(items[currentIndex].id)}
                  >
                    <source src={items[currentIndex].src} type="video/mp4" />
                    <p>Your browser doesn't support HTML5 video.</p>
                  </video>
                  <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center space-x-4 rounded-full bg-black/30 px-6 py-2 backdrop-blur-sm">
                    <button
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
                      onClick={togglePlay}
                      aria-label={isPlaying ? "Pause video" : "Play video"}
                    >
                      {isPlaying ? (
                        <Pause className="h-5 w-5" />
                      ) : (
                        <Play className="h-5 w-5" />
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Caption */}
            {items[currentIndex].caption && (
              <div className="mt-4 text-center">
                <p className="text-white">{items[currentIndex].caption}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
