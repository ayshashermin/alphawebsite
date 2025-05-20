"use client";

import { useRef, useEffect } from "react";
import {
  Award,
  Clock,
  Users,
  CheckCircle,
  Building,
  Globe,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimatedTypography } from "@/components/animated-typography";
import { motion, useInView } from "framer-motion";
import { GallerySection } from "@/components/gallery-section";

// Gallery items data
const galleryItems = [
  {
    id: "1",
    type: "video" as const,
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Video%202024-11-18%20at%2012.18.40_7045632a-SkyURRiLUe39t7yts4ocalAVZKtwOa.mp4",
    thumbnail: "/software-developer.jpeg",
    alt: "Company overview video",
    caption: "A day in the life at SN Tech Business",
  },
  {
    id: "2",
    type: "video" as const,
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/SN%20TECH%20%281%29-9CukgeMb0yji0CSyf5ZKEPW2OV3pQT.mp4",
    thumbnail: "/uploading.png",
    alt: "SN Tech promotional video",
    caption: "Our technology solutions in action",
  },
  {
    id: "3",
    type: "image" as const,
    src: "/modern-tech-team.png",
    alt: "Team collaboration",
    caption: "Our team collaborating on innovative solutions",
  },
  {
    id: "4",
    type: "image" as const,
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-xbYpZaTMkSZIiWeqwn47O7Vds9GgrG.png",
    alt: "Data analytics team",
    caption: "Our data analytics team working on business insights",
  },
  {
    id: "5",
    type: "image" as const,
    src: "/professional-woman-portrait.png",
    alt: "Team member portrait",
    caption: "Our leadership team",
  },
  {
    id: "6",
    type: "image" as const,
    src: "/professional-man-portrait.png",
    alt: "Team member portrait",
    caption: "Expert consultation in progress",
  },
  {
    id: "7",
    type: "image" as const,
    src: "/developer-activity.png",
    alt: "Development process",
    caption: "Our agile development process",
  },
  {
    id: "8",
    type: "image" as const,
    src: "/ui-ux-design.png",
    alt: "Design process",
    caption: "Creating intuitive user experiences",
  },
];

export default function AboutPage() {
  // Scroll to top when page loads
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Refs for each section to trigger animations on scroll
  const heroRef = useRef<HTMLDivElement>(null);
  const storyRef = useRef<HTMLDivElement>(null);
  const valuesRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  // Individual refs for each value card to trigger animations separately
  const valueCard1Ref = useRef<HTMLDivElement>(null);
  const valueCard2Ref = useRef<HTMLDivElement>(null);
  const valueCard3Ref = useRef<HTMLDivElement>(null);

  // Check if sections are in view
  const heroInView = useInView(heroRef, { once: true, amount: 0.2 });
  const storyInView = useInView(storyRef, { once: true, amount: 0.2 });
  const valuesInView = useInView(valuesRef, { once: true, amount: 0.2 });
  const statsInView = useInView(statsRef, { once: true, amount: 0.2 });
  const ctaInView = useInView(ctaRef, { once: true, amount: 0.2 });

  // Check if individual value cards are in view
  const valueCard1InView = useInView(valueCard1Ref, {
    once: true,
    amount: 0.2,
  });
  const valueCard2InView = useInView(valueCard2Ref, {
    once: true,
    amount: 0.2,
  });
  const valueCard3InView = useInView(valueCard3Ref, {
    once: true,
    amount: 0.2,
  });

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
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

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  // Values data
  const valuesData = [
    {
      icon: <Building className="h-8 w-8 text-primary" />,
      title: "Excellence",
      description:
        "We strive for excellence in everything we do, from code quality to client communication.",
      ref: valueCard1Ref,
      inView: valueCard1InView,
    },
    {
      icon: <CheckCircle className="h-8 w-8 text-primary" />,
      title: "Integrity",
      description:
        "We operate with transparency and honesty, building trust with our clients and partners.",
      ref: valueCard2Ref,
      inView: valueCard2InView,
    },
    {
      icon: <Globe className="h-8 w-8 text-primary" />,
      title: "Innovation",
      description:
        "We explore new technologies and approaches to solve complex business challenges.",
      ref: valueCard3Ref,
      inView: valueCard3InView,
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section ref={heroRef} className="relative pt-32 pb-16 md:pt-40 md:pb-24">
        {/* Large Typography Background */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <AnimatedTypography
            text="ABOUT"
            className="absolute -left-20 top-0 text-[15rem] font-extrabold uppercase leading-none tracking-tighter text-gray-200 opacity-80 sm:text-[20rem]"
          />
        </div>

        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-gray-50 to-white"></div>
        <div className="container relative z-10 mx-auto px-4">
          <motion.div
            className="mx-auto max-w-3xl text-center"
            variants={containerVariants}
            initial="hidden"
            animate={heroInView ? "visible" : "hidden"}
          >
            <motion.h1
              className="mb-6 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl md:text-6xl"
              variants={itemVariants}
            >
              About{" "}
              <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                SN Tech Business
              </span>
            </motion.h1>
            <motion.p
              className="mb-8 text-xl text-gray-600"
              variants={itemVariants}
            >
              Empowering businesses through innovative technology solutions
              since 2012.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Our Story Section */}
      <section ref={storyRef} className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid gap-16 md:grid-cols-2">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate={storyInView ? "visible" : "hidden"}
            >
              <motion.h2
                className="mb-6 text-3xl font-bold text-gray-900"
                variants={itemVariants}
              >
                Our Story
              </motion.h2>
              <div className="space-y-4 text-gray-600">
                <motion.p variants={itemVariants}>
                  Founded in 2012, SN Tech Business Solutions began as a small
                  team of passionate technologists with a vision to transform
                  how businesses leverage technology. What started as a boutique
                  consulting firm has grown into a global technology provider
                  serving clients across multiple industries.
                </motion.p>
                <motion.p variants={itemVariants}>
                  Our journey has been defined by continuous innovation,
                  technical excellence, and an unwavering commitment to client
                  success. Through economic ups and downs, technological shifts,
                  and market changes, we've remained focused on delivering
                  solutions that create real business value.
                </motion.p>
                <motion.p variants={itemVariants}>
                  Today, SN Tech Business Solutions employs over 200 technology
                  experts across 6 countries, serving more than 500 clients
                  worldwide. Despite our growth, we've maintained our founding
                  principles: technical excellence, client-first approach, and a
                  culture of innovation.
                </motion.p>
              </div>
            </motion.div>
            <motion.div
              className="flex items-center justify-center"
              initial={{ opacity: 0, x: 50 }}
              animate={
                storyInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }
              }
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <div className="relative">
                <div className="absolute -top-6 -left-6 h-64 w-64 rounded-full bg-primary/5"></div>
                <img
                  src="/team-collaboration.jpeg"
                  alt="Our team collaborating"
                  className="relative z-10 rounded-xl shadow-xl"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section ref={valuesRef} className="bg-gray-50 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <motion.div
            className="mx-auto max-w-3xl text-center"
            variants={containerVariants}
            initial="hidden"
            animate={valuesInView ? "visible" : "hidden"}
          >
            <motion.h2
              className="mb-4 text-3xl font-bold text-gray-900"
              variants={itemVariants}
            >
              Our Mission & Values
            </motion.h2>
            <motion.p
              className="mb-16 text-lg text-gray-600"
              variants={itemVariants}
            >
              Our mission is to empower businesses through technology, providing
              solutions that drive growth, efficiency, and competitive advantage
              in an increasingly digital world.
            </motion.p>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-3">
            {valuesData.map((value, index) => (
              <div key={index} ref={value.ref}>
                <motion.div
                  className="rounded-lg bg-white p-8 shadow-md"
                  variants={cardVariants}
                  initial="hidden"
                  animate={value.inView ? "visible" : "hidden"}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    {value.icon}
                  </div>
                  <h3 className="mb-3 text-xl font-bold text-gray-900">
                    {value.title}
                  </h3>
                  <p className="text-gray-600">{value.description}</p>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <GallerySection
        title="Our Journey in Pictures"
        subtitle="Explore our workspace, team, and culture through our visual gallery"
        items={galleryItems}
      />

      {/* Stats Section */}
      <section ref={statsRef} className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                icon: <Clock className="h-10 w-10" />,
                value: "10+",
                label: "Years of Experience",
              },
              {
                icon: <Users className="h-10 w-10" />,
                value: "500+",
                label: "Clients Worldwide",
              },
              {
                icon: <Award className="h-10 w-10" />,
                value: "50+",
                label: "Industry Awards",
              },
            ].map((stat, index) => (
              <motion.div
                key={index}
                className="flex flex-col items-center text-center"
                custom={index}
                variants={cardVariants}
                initial="hidden"
                animate={statsInView ? "visible" : "hidden"}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-primary">
                  {stat.icon}
                </div>
                <h3 className="mb-2 text-4xl font-bold text-gray-900">
                  {stat.value}
                </h3>
                <p className="text-lg text-gray-600">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section
        ref={ctaRef}
        className="bg-gradient-to-r from-primary to-primary/80 py-16 text-white"
      >
        <div className="container mx-auto px-4 text-center">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={ctaInView ? "visible" : "hidden"}
          >
            <motion.h2
              className="mb-6 text-3xl font-bold"
              variants={itemVariants}
            >
              Ready to work with us?
            </motion.h2>
            <motion.p
              className="mb-8 text-lg text-white/90"
              variants={itemVariants}
            >
              Contact our team today to discuss how we can help your business
              succeed.
            </motion.p>
            <motion.div variants={itemVariants}>
              <a
                href="https://api.whatsapp.com/send?phone=916238687692"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="bg-white text-primary hover:bg-white/90">
                  Contact Us
                </Button>
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
