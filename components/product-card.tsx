"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import type { Product } from "@/lib/data"

interface ProductCardProps {
  product: Product
  index: number
}

export function ProductCard({ product, index }: ProductCardProps) {
  const hasDiscount = product.salePrice && product.salePrice < product.price

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      <Link href={`/product/${product.id}`} className="group block">
        <div className="relative bg-card rounded-lg overflow-hidden border border-border hover:border-primary/50 transition-all duration-300">
          {/* Product Image */}
          <div className="relative aspect-[3/4] overflow-hidden">
            <Image
              src={product.image || "/placeholder.svg"}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />

            {/* Sale Badge */}
            {hasDiscount && (
              <div className="absolute top-3 left-3">
                <span className="px-2 py-1 text-xs font-bold uppercase tracking-wider bg-primary text-primary-foreground rounded">
                  Sale
                </span>
              </div>
            )}

            {/* Out of Stock Overlay */}
            {!product.inStock && (
              <div className="absolute inset-0 bg-background/80 flex items-center justify-center">
                <span className="text-sm uppercase tracking-wider text-muted-foreground">Sold Out</span>
              </div>
            )}

            {/* Quick Actions */}
            <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
              <Button
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                disabled={!product.inStock}
                onClick={(e) => {
                  e.preventDefault()
                  // Add to cart logic
                }}
              >
                Add to Cart
              </Button>
            </div>
          </div>

          {/* Product Info */}
          <div className="p-4">
            <h3 className="text-sm font-medium truncate group-hover:text-primary transition-colors">{product.name}</h3>

            <div className="flex items-center gap-2 mt-2">
              {hasDiscount ? (
                <>
                  <span className="text-sm font-bold text-primary">${product.salePrice}</span>
                  <span className="text-sm text-muted-foreground line-through">${product.price}</span>
                </>
              ) : (
                <span className="text-sm font-bold">${product.price}</span>
              )}
            </div>

            {/* Sizes */}
            <div className="flex items-center gap-1 mt-3 flex-wrap">
              {product.sizes.slice(0, 4).map((size) => (
                <span key={size} className="px-2 py-0.5 text-xs bg-secondary text-secondary-foreground rounded">
                  {size}
                </span>
              ))}
              {product.sizes.length > 4 && (
                <span className="text-xs text-muted-foreground">+{product.sizes.length - 4}</span>
              )}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
