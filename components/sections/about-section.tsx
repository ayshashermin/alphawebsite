"use client";

import type React from "react";

import { useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Award, Clock, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimatedTypography } from "@/components/animated-typography";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface StatProps {
  icon: React.ReactNode;
  value: string;
  label: string;
  index: number;
}

function Stat({ icon, value, label, index }: StatProps) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.5,
            delay: 0.8 + index * 0.2, // Start after main content with staggered delay
          },
        },
      }}
      className="flex flex-col items-center text-center"
    >
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
        {icon}
      </div>
      <h3 className="mb-2 text-3xl font-bold text-gray-900">{value}</h3>
      <p className="text-gray-600">{label}</p>
    </motion.div>
  );
}

export function AboutSection() {
  const router = useRouter();
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });

  useEffect(() => {
    if (isInView) {
      router.prefetch("/about");
    }
  }, [isInView, router]);

  const stats = [
    {
      icon: <Clock className="h-8 w-8" />,
      value: "10+",
      label: "Years of Experience",
    },
    {
      icon: <Users className="h-8 w-8" />,
      value: "200+",
      label: "Satisfied Clients",
    },
    {
      icon: <Award className="h-8 w-8" />,
      value: "50+",
      label: "Industry Awards",
    },
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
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

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative overflow-hidden bg-gray-50 py-24"
    >
      {/* Large Typography Background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <AnimatedTypography
          text="ABOUT"
          className="absolute -right-20 top-0 text-[15rem] font-extrabold uppercase leading-none tracking-tighter text-gray-200 opacity-80 sm:text-[20rem]"
          fromRight={true}
        />
      </div>

      <div className="container relative z-10 mx-auto px-4">
        <div className="grid gap-20 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center"
          >
            <img
              src="/modern-tech-team.png"
              alt="Our team"
              className="rounded-2xl shadow-xl"
            />
          </motion.div>

          <div>
            <motion.div
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              variants={containerVariants}
            >
              <motion.h2
                variants={itemVariants}
                className="mb-6 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl"
              >
                Who We Are <br />
                <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                  Our Story & Mission
                </span>
              </motion.h2>
              <motion.p
                variants={itemVariants}
                className="mb-6 text-lg text-gray-600"
              >
                SN Tech Group, established in 2021, is a growing technology
                company with a strong presence in both India and the UAE. We
                proudly serve over 50 satisfied clients across various
                industries and are continuously expanding our reach to customers
                around the globe.
              </motion.p>
              <motion.p
                variants={itemVariants}
                className="mb-8 text-lg text-gray-600"
              >
                Our commitment to innovation, quality, and customer satisfaction
                drives us to deliver reliable tech solutions that make a global
                impact.
              </motion.p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="mb-10"
            >
              <Link href="/about" prefetch>
                <Button className="bg-primary hover:bg-primary/90">
                  Learn More About Us <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </motion.div>

            <div className="grid grid-cols-3 gap-8">
              {stats.map((stat, index) => (
                <Stat
                  key={stat.label}
                  icon={stat.icon}
                  value={stat.value}
                  label={stat.label}
                  index={index}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
