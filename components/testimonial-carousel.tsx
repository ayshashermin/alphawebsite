"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useTheme } from "next-themes";

interface Testimonial {
  id: number;
  name: string;
  position: string;
  company: string;
  image: string;
  content: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Kalesh Marar",
    position: "Managing Director",
    company: "Amora Jewels.",
    image: "/professional-man-portrait.png",
    content:
      "SN Tech Business transformed our digital infrastructure completely. Their team's expertise in cloud solutions saved us 40% in operational costs while improving our system reliability.",
  },
  {
    id: 2,
    name: "Michael Chen",
    position: "CEO",
    company: "Innovate Solutions",
    image: "/professional-man-portrait.png",
    content:
      "The custom software developed by SN Tech Business has streamlined our operations and increased productivity by 35%. Their attention to detail and commitment to excellence is unmatched.",
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    position: "Marketing Director",
    company: "Global Brands",
    image: "/team-member-3.png",
    content:
      "Working with SN Tech Business on our digital marketing strategy has been a game-changer. Their data-driven approach helped us increase our conversion rates by 50% in just three months.",
  },
  {
    id: 4,
    name: "David Wilson",
    position: "Operations Manager",
    company: "Logistics Pro",
    image: "/team-member-3.png",
    content:
      "The mobile app developed by SN Tech Business has revolutionized how we manage our supply chain. Their team was responsive, professional, and delivered exactly what we needed.",
  },
];

export function TestimonialCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const { theme } = useTheme();

  const goToNext = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const goToPrevious = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex(
      (prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length
    );
  };

  const goToTestimonial = (index: number) => {
    if (isAnimating || index === currentIndex) return;
    setIsAnimating(true);
    setCurrentIndex(index);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsAnimating(false);
    }, 500);

    return () => clearTimeout(timer);
  }, [currentIndex]);

  // Auto-advance testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      goToNext();
    }, 8000);

    return () => clearInterval(interval);
  }, [currentIndex, isAnimating]);

  return (
    <section className="overflow-hidden bg-gray-50 py-16 dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-10 text-center"
        >
          <h2 className="mb-3 text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-100 sm:text-4xl">
            What Our Clients Say
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-gray-600 dark:text-gray-300">
            Don't just take our word for it. Here's what our clients have to say
            about our services.
          </p>
        </motion.div>

        <div className="relative">
          <div className="relative mx-auto h-[400px] max-w-4xl overflow-hidden rounded-2xl bg-white p-8 shadow-lg dark:bg-gray-800 sm:p-12">
            {/* Background decoration */}
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/10 opacity-50 dark:bg-primary/20" />
            <div className="absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-primary/10 opacity-50 dark:bg-primary/20" />

            {/* Quote icon */}
            <div className="absolute right-8 top-8 text-primary/20 dark:text-primary/30">
              <Quote size={80} />
            </div>

            <div className="relative z-10 flex h-full flex-col justify-between">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
                className="flex flex-col"
              >
                <p className="mb-8 text-xl leading-relaxed text-gray-700 dark:text-gray-300">
                  "{testimonials[currentIndex].content}"
                </p>

                <div className="mt-auto flex items-center">
                  <div className="relative h-16 w-16 overflow-hidden rounded-full border-2 border-primary/20 dark:border-primary/70">
                    <img
                      src={
                        testimonials[currentIndex].image || "/placeholder.svg"
                      }
                      alt={testimonials[currentIndex].name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="ml-4">
                    <h4 className="text-lg font-bold text-gray-900 dark:text-gray-100">
                      {testimonials[currentIndex].name}
                    </h4>
                    <p className="text-gray-600 dark:text-gray-400">
                      {testimonials[currentIndex].position},{" "}
                      {testimonials[currentIndex].company}
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Navigation dots */}
              <div className="mt-8 flex justify-center space-x-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToTestimonial(index)}
                    className={`h-2.5 w-2.5 rounded-full transition-all ${
                      index === currentIndex
                        ? "bg-primary dark:bg-primary/80"
                        : "bg-gray-300 hover:bg-gray-400 dark:bg-gray-700 dark:hover:bg-gray-600"
                    }`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Navigation arrows */}
          <div className="absolute left-0 top-1/2 hidden -translate-y-1/2 md:block">
            <button
              onClick={goToPrevious}
              className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-gray-800 shadow-md transition-all hover:bg-gray-100 hover:text-primary dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700 dark:hover:text-primary/80"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={24} />
            </button>
          </div>
          <div className="absolute right-0 top-1/2 hidden -translate-y-1/2 md:block">
            <button
              onClick={goToNext}
              className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-gray-800 shadow-md transition-all hover:bg-gray-100 hover:text-primary dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700 dark:hover:text-primary/80"
              aria-label="Next testimonial"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
