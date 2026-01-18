"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { Heart, Share2, Truck, RotateCcw, Shield, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { useCart } from "@/lib/cart-context"
import type { Product, Shop } from "@/lib/data"

interface ProductDetailProps {
  product: Product
  shop: Shop
  relatedProducts: Product[]
}

export function ProductDetail({ product, shop, relatedProducts }: ProductDetailProps) {
  const [selectedSize, setSelectedSize] = useState<string | null>(null)
  const [currentImage, setCurrentImage] = useState(0)
  const [isWishlisted, setIsWishlisted] = useState(false)
  const { addItem } = useCart()

  const hasDiscount = product.salePrice && product.salePrice < product.price
  const discountPercent = hasDiscount ? Math.round((1 - product.salePrice! / product.price) * 100) : 0

  // Simulate multiple product images
  const images = [product.image, product.image, product.image]

  const handleAddToCart = () => {
    if (!selectedSize) return
    addItem(product, selectedSize)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
        {/* Image Gallery */}
        <div className="space-y-4">
          {/* Main Image */}
          <motion.div
            key={currentImage}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative aspect-[3/4] bg-card rounded-xl overflow-hidden"
          >
            <Image
              src={images[currentImage] || "/placeholder.svg"}
              alt={product.name}
              fill
              className="object-cover"
              priority
            />

            {/* Navigation Arrows */}
            {images.length > 1 && (
              <>
                <button
                  onClick={() => setCurrentImage((prev) => (prev === 0 ? images.length - 1 : prev - 1))}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-background/80 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-background transition-colors"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={() => setCurrentImage((prev) => (prev === images.length - 1 ? 0 : prev + 1))}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-background/80 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-background transition-colors"
                  aria-label="Next image"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}

            {/* Sale Badge */}
            {hasDiscount && (
              <div className="absolute top-4 left-4">
                <span className="px-3 py-1.5 text-sm font-bold uppercase tracking-wider bg-primary text-primary-foreground rounded-lg">
                  -{discountPercent}%
                </span>
              </div>
            )}
          </motion.div>

          {/* Thumbnail Strip */}
          <div className="flex gap-2 overflow-x-auto pb-2">
            {images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentImage(idx)}
                className={cn(
                  "relative w-20 h-24 rounded-lg overflow-hidden shrink-0 border-2 transition-colors",
                  currentImage === idx ? "border-primary" : "border-transparent hover:border-border",
                )}
              >
                <Image
                  src={img || "/placeholder.svg"}
                  alt={`${product.name} view ${idx + 1}`}
                  fill
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href={`/shop/${shop.id}`} className="hover:text-foreground transition-colors">
              {shop.name}
            </Link>
            <span>/</span>
            <span className="text-foreground truncate">{product.name}</span>
          </nav>

          {/* Shop Link */}
          <Link href={`/shop/${shop.id}`} className="inline-flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full bg-card border border-border overflow-hidden flex items-center justify-center">
              <Image
                src={shop.logo || "/placeholder.svg"}
                alt={shop.name}
                width={24}
                height={24}
                className="object-contain"
              />
            </div>
            <span className="text-sm font-medium group-hover:text-primary transition-colors">{shop.name}</span>
          </Link>

          {/* Title & Price */}
          <div>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight">{product.name}</h1>
            <div className="flex items-center gap-3 mt-3">
              {hasDiscount ? (
                <>
                  <span className="text-2xl md:text-3xl font-bold text-primary">${product.salePrice}</span>
                  <span className="text-lg text-muted-foreground line-through">${product.price}</span>
                </>
              ) : (
                <span className="text-2xl md:text-3xl font-bold">${product.price}</span>
              )}
            </div>
          </div>

          {/* Size Selection */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium">Select Size</span>
              <button className="text-sm text-primary hover:underline">Size Guide</button>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={cn(
                    "min-w-[48px] h-12 px-4 rounded-lg border text-sm font-medium transition-all",
                    selectedSize === size
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card hover:border-primary",
                  )}
                >
                  {size}
                </button>
              ))}
            </div>
            {!selectedSize && <p className="text-xs text-muted-foreground mt-2">Please select a size to continue</p>}
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              size="lg"
              className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 h-14 text-base"
              disabled={!selectedSize || !product.inStock}
              onClick={handleAddToCart}
            >
              {!product.inStock ? "Sold Out" : "Add to Cart"}
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="flex-1 h-14 text-base border-border hover:border-primary hover:text-primary bg-transparent"
              disabled={!selectedSize || !product.inStock}
              onClick={handleAddToCart}
            >
              Buy Now
            </Button>
            <Button
              size="lg"
              variant="outline"
              className={cn(
                "h-14 w-14 shrink-0 border-border bg-transparent",
                isWishlisted && "border-primary text-primary",
              )}
              onClick={() => setIsWishlisted(!isWishlisted)}
            >
              <Heart className={cn("h-5 w-5", isWishlisted && "fill-primary")} />
              <span className="sr-only">Add to wishlist</span>
            </Button>
            <Button size="lg" variant="outline" className="h-14 w-14 shrink-0 border-border bg-transparent">
              <Share2 className="h-5 w-5" />
              <span className="sr-only">Share product</span>
            </Button>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-border">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
                <Truck className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium">Free Shipping</p>
                <p className="text-xs text-muted-foreground">On orders over $100</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
                <RotateCcw className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium">Easy Returns</p>
                <p className="text-xs text-muted-foreground">30-day return policy</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
                <Shield className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium">Secure Payment</p>
                <p className="text-xs text-muted-foreground">100% protected</p>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="pt-6 border-t border-border">
            <h3 className="text-lg font-semibold mb-3">Description</h3>
            <p className="text-muted-foreground leading-relaxed">
              Premium quality {product.name.toLowerCase()} from {shop.name}. Crafted with attention to detail and made
              from high-quality materials for lasting comfort and style. Perfect for everyday wear or special occasions.
            </p>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-16 md:mt-24 pt-12 border-t border-border">
          <h2 className="text-2xl md:text-3xl font-bold mb-8">You May Also Like</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {relatedProducts.slice(0, 4).map((relProduct, index) => (
              <Link key={relProduct.id} href={`/product/${relProduct.id}`} className="group block">
                <div className="relative aspect-[3/4] bg-card rounded-lg overflow-hidden border border-border hover:border-primary/50 transition-all">
                  <Image
                    src={relProduct.image || "/placeholder.svg"}
                    alt={relProduct.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="mt-3">
                  <h4 className="text-sm font-medium truncate group-hover:text-primary transition-colors">
                    {relProduct.name}
                  </h4>
                  <p className="text-sm font-bold mt-1">${relProduct.salePrice || relProduct.price}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
