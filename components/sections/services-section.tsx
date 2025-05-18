"use client";

import { useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FlipCard } from "@/components/flip-card";
import { AnimatedTypography } from "@/components/animated-typography";

export function ServicesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });

  const services = [
    {
      title: "Web Development",
      description:
        "Custom websites and web applications designed to enhance your online presence and drive business growth.",
      frontImage: "/software-integration.svg",
      features: [
        "Responsive design for all devices",
        "SEO optimization",
        "Content management systems",
        "E-commerce integration",
      ],
    },
    {
      title: "Custom Software",
      description:
        "Bespoke software solutions tailored to your specific business requirements and processes.",
      frontImage: "/custom-software-illustration.png",
      features: [
        "Custom application development",
        "Legacy system modernization",
        "API integration",
        "Ongoing support",
      ],
    },
    {
      title: "Mobile App Development",
      description:
        "Native and cross-platform mobile applications that deliver exceptional user experiences across devices.",
      frontImage: "/mobile-app-illustration.png",
      features: [
        "iOS & Android development",
        "Cross-platform solutions",
        "UI/UX design",
        "App store optimization",
      ],
    },
    {
      title: "Digital Marketing",
      description:
        "Strategic digital marketing services to increase your brand visibility and drive qualified leads.",
      frontImage: "/digital-marketing-illustration.png",
      features: [
        "SEO & content marketing",
        "Social media management",
        "PPC advertising",
        "Analytics & reporting",
      ],
    },
  ];

  // Main container variants for staggered animations
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.1,
      },
    },
  };

  // Heading variants
  const headingVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  // Subheading variants with delay
  const subheadingVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
        delay: 0.2,
      },
    },
  };

  // Service cards container variants
  const cardsContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.4, // Start after headings are visible
      },
    },
  };

  // Individual card variants
  const cardVariants = {
    hidden: { opacity: 0, x: -30, y: 20 },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        duration: 0.6,
        type: "spring",
        stiffness: 100,
        damping: 12,
      },
    },
  };

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.location.hash === "#services" &&
      sectionRef.current
    ) {
      sectionRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative overflow-hidden bg-white pt-32 pb-24"
    >
      {/* Large Typography Background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <AnimatedTypography
          text="TECH"
          className="absolute -left-20 top-0 text-[15rem] font-extrabold uppercase leading-none tracking-tighter text-gray-200 sm:text-[20rem]"
        />
      </div>

      <motion.div
        className="container relative z-10 mx-auto px-4"
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        <div className="mb-12 max-w-2xl">
          <motion.h2
            variants={headingVariants}
            className="mb-4 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl"
          >
            Innovative Services <br />
            <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
              For Modern Businesses
            </span>
          </motion.h2>

          <motion.p
            variants={subheadingVariants}
            className="text-lg text-gray-600"
          >
            We provide cutting-edge technology solutions that help businesses
            transform, grow, and succeed in the digital landscape. Our expert
            team delivers tailored services to meet your unique needs.
          </motion.p>
        </div>

        <motion.div
          className="grid gap-8 md:grid-cols-2 lg:grid-cols-4"
          variants={cardsContainerVariants}
        >
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              variants={cardVariants}
              custom={index}
            >
              <FlipCard
                title={service.title}
                description={service.description}
                frontImage={service.frontImage}
                features={service.features}
              />
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
