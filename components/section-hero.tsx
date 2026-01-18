"use client"

import { motion } from "framer-motion"

interface SectionHeroProps {
  title: string
  subtitle: string
  description: string
}

export function SectionHero({ title, subtitle, description }: SectionHeroProps) {
  return (
    <section className="relative py-16 md:py-24 lg:py-32 border-b border-border overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <p className="text-sm md:text-base uppercase tracking-[0.3em] text-primary mb-4">{subtitle}</p>
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tighter">{title}</h1>
          <p className="text-lg md:text-xl text-muted-foreground mt-6 max-w-2xl">{description}</p>
        </motion.div>
      </div>
    </section>
  )
}
