"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

interface AnimatedTypographyProps {
  text: string
  className?: string
  fromRight?: boolean
}

export function AnimatedTypography({ text, className, fromRight = false }: AnimatedTypographyProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  // Create an array of letters from the text
  const letters = Array.from(text)

  // Animation variants for container
  const containerVariants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2, // Increased stagger time for more pronounced effect
        delayChildren: 0.1,
      },
    },
  }

  // Animation variants for individual letters
  const letterVariants = {
    hidden: {
      opacity: 0,
      x: fromRight ? 100 : -100, // Increased distance for more dramatic effect
      y: 40,
      rotateY: fromRight ? 45 : -45,
    },
    visible: {
      opacity: 0.8,
      x: 0,
      y: 0,
      rotateY: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12,
        duration: 0.8, // Longer duration for each letter
      },
    },
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
    >
      {letters.map((letter, index) => (
        <motion.span
          key={index}
          variants={letterVariants}
          style={{ display: "inline-block" }}
          aria-hidden="true"
          // Add a custom transition delay based on index for even more pronounced staggering
          transition={{
            type: "spring",
            stiffness: 100,
            damping: 12,
            delay: index * 0.1, // Additional delay based on letter position
          }}
        >
          {letter}
        </motion.span>
      ))}
    </motion.div>
  )
}
