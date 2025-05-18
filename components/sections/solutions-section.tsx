"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimatedTypography } from "@/components/animated-typography";
import Link from "next/link";

interface SolutionProps {
  title: string;
  description: string;
  benefits: string[];
  image: string;
  index: number;
}

function Solution({
  title,
  description,
  benefits,
  image,
  index,
}: SolutionProps) {
  const isEven = index % 2 === 0;

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: {
            staggerChildren: 0.1,
            delayChildren: index * 0.2, // Delay based on solution index
          },
        },
      }}
      className="grid gap-8 md:grid-cols-2"
    >
      <motion.div
        variants={{
          hidden: { opacity: 0, x: isEven ? -30 : 30 },
          visible: {
            opacity: 1,
            x: 0,
            transition: { duration: 0.6 },
          },
        }}
        className={`flex flex-col justify-center ${
          isEven ? "md:order-1" : "md:order-2"
        }`}
      >
        <motion.h3
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
          }}
          className="mb-6 text-2xl font-bold text-gray-900"
        >
          {title}
        </motion.h3>

        <motion.p
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
          }}
          className="mb-8 text-gray-600"
        >
          {description}
        </motion.p>

        <motion.div
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2,
              },
            },
          }}
          className="mb-8 space-y-4"
        >
          {benefits.map((benefit, i) => (
            <motion.div
              key={i}
              variants={{
                hidden: { opacity: 0, x: -10 },
                visible: { opacity: 1, x: 0, transition: { duration: 0.3 } },
              }}
              className="flex items-start"
            >
              <CheckCircle className="mr-3 h-5 w-5 shrink-0 text-green-500" />
              <span className="text-gray-700">{benefit}</span>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          variants={{
            hidden: { opacity: 0, y: 10 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
          }}
        >
          <a
            href="https://api.whatsapp.com/send?phone=916238687692"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button className="bg-primary hover:bg-primary/90">
              Learn More <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        variants={{
          hidden: { opacity: 0, x: isEven ? 30 : -30 },
          visible: {
            opacity: 1,
            x: 0,
            transition: { duration: 0.6, delay: 0.2 },
          },
        }}
        className={`flex items-center justify-center ${
          isEven ? "md:order-2" : "md:order-1"
        }`}
        style={{ perspective: "1000px" }}
      >
        <motion.div
          className="relative w-full max-w-md overflow-hidden rounded-xl shadow-lg"
          initial={{ rotateY: 0 }}
          whileHover={{
            rotateY: isEven ? -8 : 8,
            transition: { duration: 0.4, ease: "easeOut" },
          }}
          style={{
            transformStyle: "preserve-3d",
            transformOrigin: isEven ? "left center" : "right center",
          }}
        >
          <img
            src={image || "/placeholder.svg"}
            alt={title}
            className="h-auto w-full object-contain"
          />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export function SolutionsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });

  const solutions = [
    {
      title: "Jewellery Retail",
      description:
        "Specialized software designed to streamline and optimize operations in jewelry retail businesses with features like inventory tracking, billing, customer management, and weight-based pricing.",
      benefits: [
        "Simplified inventory management for precious items",
        "Accurate weight-based pricing calculations",
        "Enhanced customer relationship management",
        "Streamlined billing and invoicing",
      ],
      image: "/client-logo-kiora.png",
    },
    {
      title: "HRMS",
      description:
        "Digital tool designed to manage, automate, and streamline HR processes within an organization, enhancing efficiency by centralizing employee data and facilitating key HR functions.",
      benefits: [
        "Centralized employee data management",
        "Automated payroll processing",
        "Streamlined recruitment and onboarding",
        "Improved compliance with labor regulations",
      ],
      image: "/team-member-1.png",
    },
  ];

  // Main container variants for the entire section
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.1,
        when: "beforeChildren",
      },
    },
  };

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden py-24"
      style={{
        background:
          "linear-gradient(135deg, #f5f7ff 0%, #eef1ff 25%, #e8eaff 50%, #f0e7ff 75%, #f5e9ff 100%)",
      }}
    >
      {/* Large Typography Background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <AnimatedTypography
          text="SOLVE"
          className="absolute -left-20 top-0 text-[15rem] font-extrabold uppercase leading-none tracking-tighter text-white opacity-70 sm:text-[20rem]"
        />
      </div>

      <motion.div
        className="container relative z-10 mx-auto px-4"
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={containerVariants}
      >
        <motion.div
          className="mb-12 text-center"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.2,
              },
            },
          }}
        >
          <motion.h2
            className="mb-4 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.3,
                },
              },
            }}
          >
            <motion.span
              className="block"
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
              }}
            >
              Business Solutions
            </motion.span>
            <motion.span
              className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent"
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
              }}
            >
              That Drive Results
            </motion.span>
          </motion.h2>

          <motion.p
            className="mx-auto max-w-2xl text-lg text-gray-600"
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
            }}
          >
            Our specialized business solutions are designed to address your
            industry-specific challenges and help you achieve sustainable growth
            and competitive advantage.
          </motion.p>
        </motion.div>

        <motion.div
          className="space-y-24"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.4,
                delayChildren: 0.3,
              },
            },
          }}
        >
          {solutions.map((solution, index) => (
            <Solution
              key={solution.title}
              title={solution.title}
              description={solution.description}
              benefits={solution.benefits}
              image={solution.image}
              index={index}
            />
          ))}
        </motion.div>

        <motion.div
          className="mt-16 text-center"
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
          }}
        >
          <Link href="/solutions" prefetch>
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              View All Solutions <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
