"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { Star } from "lucide-react"
import type { Shop } from "@/lib/data"

interface ShopCardProps {
  shop: Shop
  index: number
}

export function ShopCard({ shop, index }: ShopCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
    >
      <Link href={`/shop/${shop.id}`} className="group block">
        <div className="relative bg-card rounded-lg overflow-hidden border border-border hover:border-primary/50 transition-all duration-500">
          {/* Hero Image */}
          <div className="relative h-64 md:h-80 overflow-hidden">
            <Image
              src={shop.heroImage || "/placeholder.svg"}
              alt={shop.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />

            {/* Logo Badge */}
            <div className="absolute top-4 left-4">
              <div className="w-12 h-12 rounded-full bg-background/90 backdrop-blur-sm flex items-center justify-center border border-border overflow-hidden">
                <Image
                  src={shop.logo || "/placeholder.svg"}
                  alt={`${shop.name} logo`}
                  width={32}
                  height={32}
                  className="object-contain"
                />
              </div>
            </div>

            {/* Category Tag */}
            <div className="absolute top-4 right-4">
              <span className="px-3 py-1 text-xs uppercase tracking-wider bg-primary/10 text-primary rounded-full border border-primary/20">
                {shop.category}
              </span>
            </div>
          </div>

          {/* Shop Info */}
          <div className="p-5 md:p-6">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="text-lg md:text-xl font-bold tracking-tight group-hover:text-primary transition-colors">
                  {shop.name}
                </h3>
                <p className="text-sm text-muted-foreground mt-1">{shop.tagline}</p>
              </div>
              <div className="flex items-center gap-1 text-sm">
                <Star className="h-4 w-4 fill-primary text-primary" />
                <span>{shop.rating}</span>
              </div>
            </div>

            {/* Mini Product Grid */}
            <div className="grid grid-cols-4 gap-2 mt-4">
              {shop.featuredProducts.slice(0, 4).map((product) => (
                <div key={product.id} className="relative aspect-square rounded-md overflow-hidden bg-secondary">
                  <Image
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
              ))}
            </div>

            {/* Followers */}
            <div className="mt-4 pt-4 border-t border-border">
              <p className="text-xs text-muted-foreground">
                <span className="text-foreground font-medium">{shop.followers.toLocaleString()}</span> followers
              </p>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
