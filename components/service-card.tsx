"use client"

import type React from "react"
import { useState } from "react"
import { ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

interface ServiceCardProps {
  icon: React.ReactNode
  title: string
  description: string
}

export function ServiceCard({ icon, title, description }: ServiceCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 dark:border-gray-800 dark:bg-gray-900",
        isHovered && "shadow-lg",
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-primary/10 opacity-0 transition-all duration-500 group-hover:opacity-100 dark:bg-primary/20" />

      <div className="relative z-10">
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-lg bg-primary/5 transition-all duration-300 group-hover:bg-primary/10 dark:bg-primary/30 dark:group-hover:bg-primary/50">
          {icon}
        </div>

        <h3 className="mb-3 text-xl font-bold text-gray-900 dark:text-gray-100">{title}</h3>

        <p className="mb-6 text-gray-600 dark:text-gray-300">{description}</p>

        <a
          href="https://api.whatsapp.com/send?phone=916238687692"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center text-primary transition-all duration-300 group-hover:translate-x-1 dark:text-primary/80"
        >
          <span className="font-medium">Learn more</span>
          <ArrowRight className="ml-2 h-4 w-4" />
        </a>
      </div>
    </div>
  )
}
