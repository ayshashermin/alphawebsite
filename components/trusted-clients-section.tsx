"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

// Client logos - all 22 logos
const clientLogos = [
  {
    src: "/client-logo-kiora.png",
    alt: "Kiora Gold & Diamonds",
  },
  {
    src: "/client-logo-gold-palace.png",
    alt: "Gold Palace Jewellery",
  },
  {
    src: "/client-logo-noor-al-alif.png",
    alt: "Noor Al Alif",
  },
  {
    src: "/client-logo-al-fazaah.png",
    alt: "Al Fazaah Gold & Diamonds",
  },
  {
    src: "/client-logo-navratna.png",
    alt: "Navratna Jewellery",
  },
  {
    src: "/client-logo-mypromise.png",
    alt: "MyPromise Gold & Diamonds",
  },
  {
    src: "/client-logo-blue-pearl.png",
    alt: "Blue Pearl",
  },
  {
    src: "/client-logo-vishwas.png",
    alt: "Vishwas Jewellery",
  },
  {
    src: "/client-logo-hr-gold.png",
    alt: "HR Gold & Silver",
  },
  {
    src: "/client-logo-zara-gold.png",
    alt: "Zara Gold & Diamonds",
  },
  {
    src: "/client-logo-bright-gold.png",
    alt: "Bright Gold",
  },
  {
    src: "/client-logo-koduvally.png",
    alt: "Koduvally Jewellery",
  },
  {
    src: "/client-logo-kalima.png",
    alt: "Kalima Gold & Diamonds",
  },
  {
    src: "/client-logo-mygold.png",
    alt: "MyGold Gold & Diamonds",
  },
  {
    src: "/client-logo-m-jewels.png",
    alt: "M Jewellery",
  },
  {
    src: "/client-logo-emirates-gold.png",
    alt: "New Emirates Gold",
  },
  {
    src: "/client-logo-aamees.png",
    alt: "Aamees Gold & Silver",
  },
  {
    src: "/client-logo-venus.png",
    alt: "Venus Gold & Silver",
  },
  {
    src: "/client-logo-kunhatta.png",
    alt: "Kunhatta Jewellery",
  },
  {
    src: "/client-logo-zara-boutique.png",
    alt: "Zara Gold Boutique Jewellery",
  },
  {
    src: "/client-logo-swis.png",
    alt: "Swis Jewels",
  },
  {
    src: "/client-logo-amora.png",
    alt: "Amora Jewels",
  },
];

type TrustedClientsSectionProps = {
  ctaButtonUrl: string;
  ctaButtonText?: string;
};

export function TrustedClientsSection({
  ctaButtonUrl,
  ctaButtonText = "Read Success Stories",
}: TrustedClientsSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.2 });

  // Animation variants for staggered animations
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

  const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  // Split logos into two groups for two rows (no repeating logos between rows)
  const firstRowLogos = clientLogos.slice(0, Math.ceil(clientLogos.length / 2));
  const secondRowLogos = clientLogos.slice(Math.ceil(clientLogos.length / 2));

  return (
    <section
      id="trusted-clients"
      ref={containerRef}
      className="relative overflow-hidden py-16"
      style={{
        background:
          "linear-gradient(135deg, #f5f7ff 0%, #eef1ff 25%, #e8eaff 50%, #f0e7ff 75%, #f5e9ff 100%)",
      }}
    >
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(120,119,198,0.08),transparent_70%)]"></div>
      </div>

      <motion.div
        className="mx-auto max-w-7xl px-6 lg:px-8"
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        {/* Section heading */}
        <motion.div
          className="mb-12 text-center"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.h2
            className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl"
            variants={textVariants}
          >
            Trusted by leaders
          </motion.h2>

          <motion.p
            className="mt-2 text-xl text-gray-500"
            variants={textVariants}
          >
            from various industries
          </motion.p>

          <motion.p
            className="mx-auto mt-6 max-w-md text-center text-base text-gray-600"
            variants={textVariants}
          >
            Learn why professionals trust our solutions to complete their
            customer journeys.
          </motion.p>
        </motion.div>

        {/* Return to original carousel style that was working */}
        <div className="relative mb-8 overflow-hidden">
          <div className="logos-slide-track">
            {/* First row logos */}
            {firstRowLogos.map((logo, index) => (
              <div key={`row1-${index}`} className="logo-slide">
                <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-full bg-white p-2 shadow-md transition-transform duration-300 hover:scale-110 sm:h-24 sm:w-24">
                  <img
                    src={logo.src || "/placeholder.svg"}
                    alt={logo.alt}
                    className="h-full w-full object-contain"
                  />
                </div>
              </div>
            ))}

            {/* Duplicate set for seamless looping */}
            {firstRowLogos.map((logo, index) => (
              <div key={`row1-dup-${index}`} className="logo-slide">
                <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-full bg-white p-2 shadow-md transition-transform duration-300 hover:scale-110 sm:h-24 sm:w-24">
                  <img
                    src={logo.src || "/placeholder.svg"}
                    alt={logo.alt}
                    className="h-full w-full object-contain"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Infinite carousel - second row (reverse direction) */}
        <div className="relative mb-12 overflow-hidden">
          <div className="logos-slide-track-reverse">
            {/* Second row logos (different from first row) */}
            {secondRowLogos.map((logo, index) => (
              <div key={`row2-${index}`} className="logo-slide">
                <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-full bg-white p-2 shadow-md transition-transform duration-300 hover:scale-110 sm:h-24 sm:w-24">
                  <img
                    src={logo.src || "/placeholder.svg"}
                    alt={logo.alt}
                    className="h-full w-full object-contain"
                  />
                </div>
              </div>
            ))}

            {/* Duplicate set for seamless looping */}
            {secondRowLogos.map((logo, index) => (
              <div key={`row2-dup-${index}`} className="logo-slide">
                <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-full bg-white p-2 shadow-md transition-transform duration-300 hover:scale-110 sm:h-24 sm:w-24">
                  <img
                    src={logo.src || "/placeholder.svg"}
                    alt={logo.alt}
                    className="h-full w-full object-contain"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Button */}
        <motion.div className="text-center" variants={textVariants}>
          <a href={ctaButtonUrl} target="_blank" rel="noopener noreferrer">
            <Button className="rounded-full bg-gray-900 px-6 py-2 text-white hover:bg-gray-800 group">
              {ctaButtonText}
              <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Button>
          </a>
        </motion.div>
      </motion.div>

      {/* CSS for the infinite carousel animation */}
      <style jsx global>{`
        @keyframes slide {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        @keyframes slide-reverse {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0);
          }
        }

        .logos-slide-track {
          display: flex;
          animation: slide 35s linear infinite;
          width: calc(200px * ${firstRowLogos.length * 2});
        }

        .logos-slide-track-reverse {
          display: flex;
          animation: slide-reverse 40s linear infinite;
          width: calc(200px * ${secondRowLogos.length * 2});
        }

        .logos-slide-track:hover,
        .logos-slide-track-reverse:hover {
          animation-play-state: paused;
        }

        .logo-slide {
          width: 200px;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0 30px;
        }

        @media (max-width: 768px) {
          .logos-slide-track,
          .logos-slide-track-reverse {
            width: calc(
              160px *
                ${Math.max(firstRowLogos.length, secondRowLogos.length) * 2}
            );
          }

          .logo-slide {
            width: 160px;
            padding: 0 20px;
          }
        }
      `}</style>
    </section>
  );
}
