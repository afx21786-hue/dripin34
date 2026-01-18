"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Star, Heart, Share2, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Shop } from "@/lib/data"
import { useState } from "react"

interface ShopHeaderProps {
  shop: Shop
}

export function ShopHeader({ shop }: ShopHeaderProps) {
  const [isFollowing, setIsFollowing] = useState(false)

  return (
    <section className="relative">
      {/* Hero Banner */}
      <div className="relative h-64 md:h-80 lg:h-96 overflow-hidden">
        <Image src={shop.heroImage || "/placeholder.svg"} alt={shop.name} fill className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
      </div>

      {/* Shop Info */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative -mt-20 md:-mt-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col md:flex-row md:items-end gap-4 md:gap-6"
          >
            {/* Logo */}
            <div className="w-28 h-28 md:w-36 md:h-36 rounded-2xl bg-card border-4 border-background overflow-hidden shadow-lg flex items-center justify-center">
              <Image
                src={shop.logo || "/placeholder.svg"}
                alt={`${shop.name} logo`}
                width={80}
                height={80}
                className="object-contain"
              />
            </div>

            {/* Info */}
            <div className="flex-1 pb-2">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3 flex-wrap">
                    <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight">{shop.name}</h1>
                    <span className="px-3 py-1 text-xs uppercase tracking-wider bg-primary/10 text-primary rounded-full border border-primary/20">
                      {shop.category}
                    </span>
                  </div>
                  <p className="text-muted-foreground mt-1 md:text-lg">{shop.tagline}</p>
                  <div className="flex items-center gap-4 mt-3 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-primary text-primary" />
                      <span className="font-medium text-foreground">{shop.rating}</span>
                      <span>(128 reviews)</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      <span>Los Angeles, CA</span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-3">
                  <Button
                    variant={isFollowing ? "secondary" : "default"}
                    onClick={() => setIsFollowing(!isFollowing)}
                    className={isFollowing ? "" : "bg-primary text-primary-foreground hover:bg-primary/90"}
                  >
                    <Heart className={`h-4 w-4 mr-2 ${isFollowing ? "fill-primary text-primary" : ""}`} />
                    {isFollowing ? "Following" : "Follow"}
                  </Button>
                  <Button variant="outline" size="icon">
                    <Share2 className="h-4 w-4" />
                    <span className="sr-only">Share</span>
                  </Button>
                </div>
              </div>

              {/* Stats */}
              <div className="flex items-center gap-6 mt-4 pt-4 border-t border-border">
                <div>
                  <p className="text-lg font-bold">{shop.followers.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground">Followers</p>
                </div>
                <div>
                  <p className="text-lg font-bold">{shop.featuredProducts.length * 12}</p>
                  <p className="text-xs text-muted-foreground">Products</p>
                </div>
                <div>
                  <p className="text-lg font-bold">98%</p>
                  <p className="text-xs text-muted-foreground">Positive Reviews</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
