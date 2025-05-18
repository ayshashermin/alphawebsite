"use client";

import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type HeroCarouselProps = {
  ctaButtonUrl: string;
};

const slides = [
  {
    id: 1,
    title: "Innovative IT Solutions",
    subtitle: "Transforming businesses through technology",
    description:
      "Cutting-edge solutions that drive growth and efficiency for your business",
    image: "/hero-slide-1.png",
    ctaText: "Explore Services",
  },
  {
    id: 2,
    title: "Custom Software Development",
    subtitle: "Tailored to your business needs",
    description:
      "Bespoke applications designed to solve your unique business challenges",
    image: "/team-collaboration.jpeg",
    ctaText: "View Our Work",
  },
  {
    id: 3,
    title: "Global IT Expertise",
    subtitle: "Serving clients worldwide",
    description:
      "With presence in multiple countries, we deliver solutions across the globe",
    image: "/software-developer.jpeg",
    ctaText: "Our Locations",
  },
];

export function HeroCarousel({ ctaButtonUrl }: HeroCarouselProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const goToSlide = useCallback(
    (index: number) => {
      if (isAnimating) return;
      setIsAnimating(true);
      setCurrentSlide(index);
      setTimeout(() => setIsAnimating(false), 500);
    },
    [isAnimating]
  );

  const nextSlide = useCallback(() => {
    goToSlide((currentSlide + 1) % slides.length);
  }, [currentSlide, goToSlide]);

  useEffect(() => {
    const interval = setInterval(nextSlide, 6000);
    return () => clearInterval(interval);
  }, [nextSlide]);

  return (
    <div className="relative h-screen w-full overflow-hidden">
      {/* Background gradient overlay - much lighter now */}
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-primary/35 to-primary/25"></div>

      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={cn(
            "absolute inset-0 transition-all duration-700 ease-in-out",
            index === currentSlide ? "opacity-100" : "opacity-0"
          )}
        >
          <img
            src={slide.image || "/placeholder.svg"}
            alt={slide.title}
            className="h-full w-full object-cover"
          />
        </div>
      ))}

      {/* Content */}
      <div className="container relative z-20 mx-auto flex h-full flex-col justify-center px-4 md:px-6 lg:px-8 text-white">
        <div className="max-w-2xl">
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              className={cn(
                "transition-all duration-700 ease-in-out",
                index === currentSlide
                  ? "block opacity-100"
                  : "absolute opacity-0"
              )}
            >
              <div className="inline-flex items-center rounded-full border border-white/30 bg-primary/20 px-4 py-1.5 text-sm text-white">
                <span className="mr-2 h-2 w-2 rounded-full bg-white"></span>
                {slide.subtitle}
              </div>
              <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
                <span className="block">{slide.title}</span>
              </h1>
              <p className="mt-6 max-w-md text-lg text-white/90">
                {slide.description}
              </p>
              <div className="mt-10">
                <a
                  href={ctaButtonUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button size="lg" className="bg-primary hover:bg-primary/90">
                    {slide.ctaText}
                  </Button>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Dots */}
        <div className="absolute bottom-8 left-0 right-0 z-30 flex justify-center space-x-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={cn(
                "h-2 w-8 rounded-full transition-all duration-300",
                index === currentSlide ? "bg-primary" : "bg-white/30"
              )}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
