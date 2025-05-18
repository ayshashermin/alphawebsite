"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

interface TechnologyProps {
  name: string
  icon: string
  delay: number
  isInView: boolean
}

function Technology({ name, icon, delay, isInView }: TechnologyProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.5, delay }}
      className="group flex flex-col items-center"
    >
      <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-xl bg-white p-4 shadow-md transition-all duration-300 group-hover:shadow-lg dark:bg-gray-800 dark:shadow-gray-800/30">
        <img src={icon || "/placeholder.svg"} alt={name} className="h-12 w-12 object-contain" />
      </div>
      <p className="text-center font-medium text-gray-700 dark:text-gray-300">{name}</p>
    </motion.div>
  )
}

export function TechnologySection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 })

  const technologies = [
    { name: "React", icon: "/tech-react.png" },
    { name: "Node.js", icon: "/tech-node.png" },
    { name: "Python", icon: "/tech-python.png" },
    { name: "AWS", icon: "/tech-aws.png" },
    { name: "Azure", icon: "/tech-azure.png" },
  ]

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-gray-50 py-32 dark:bg-gray-900">
      {/* Large Typography Background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-20 top-0 text-[15rem] font-extrabold uppercase leading-none tracking-tighter text-gray-200 opacity-80 dark:text-gray-800 sm:text-[20rem]">
          STACK
        </div>
      </div>

      <div className="container relative z-10 mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="mb-6 text-4xl font-bold tracking-tight text-gray-900 dark:text-gray-100 sm:text-5xl">
            Technology Stack <br />
            <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent dark:from-primary/80 dark:to-primary/60">
              Powering Your Success
            </span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-gray-600 dark:text-gray-300">
            We leverage cutting-edge technologies to build robust, scalable, and future-proof solutions that give your
            business a competitive edge in the digital landscape.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:grid-cols-5">
          {technologies.map((tech, index) => (
            <Technology
              key={tech.name}
              name={tech.name}
              icon={tech.icon}
              delay={0.2 + index * 0.05}
              isInView={isInView}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <Button size="lg" className="bg-primary hover:bg-primary/90 dark:bg-primary dark:hover:bg-primary/80">
            Our Technology Approach <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
