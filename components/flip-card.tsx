"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"

interface FlipCardProps {
  frontImage: string
  title: string
  description: string
  features: string[]
}

export function FlipCard({ frontImage, title, description, features }: FlipCardProps) {
  const [isFlipped, setIsFlipped] = useState(false)

  return (
    <div
      className="h-[400px] w-full perspective-1000"
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
      onFocus={() => setIsFlipped(true)}
      onBlur={() => setIsFlipped(false)}
      tabIndex={0}
      role="button"
      aria-pressed={isFlipped}
    >
      <div
        className={cn(
          "relative h-full w-full preserve-3d transition-all duration-700",
          isFlipped ? "rotate-y-180" : "",
        )}
      >
        {/* Front of card */}
        <div className="absolute inset-0 backface-hidden rounded-xl border border-gray-200 bg-white p-6 shadow-md">
          <div className="flex h-full flex-col items-center justify-center">
            <div className="mb-6 h-48 w-48">
              <img src={frontImage || "/placeholder.svg"} alt={title} className="h-full w-full object-contain" />
            </div>
            <h3 className="mb-2 text-center text-xl font-bold text-gray-900">{title}</h3>
            <p className="text-center text-sm text-gray-500">Hover to see details</p>
          </div>
        </div>

        {/* Back of card */}
        <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-xl border border-gray-200 bg-gradient-to-br from-primary/5 to-primary/10 p-6 shadow-md">
          <div className="flex h-full flex-col justify-between">
            <div>
              <h3 className="mb-4 text-xl font-bold text-primary">{title}</h3>
              <p className="mb-6 text-gray-700">{description}</p>
              <ul className="space-y-2">
                {features.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <span className="mr-2 text-primary">•</span>
                    <span className="text-sm text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            <p className="text-center text-sm text-gray-500">Hover to flip back</p>
          </div>
        </div>
      </div>
    </div>
  )
}
