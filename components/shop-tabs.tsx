"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { ProductCard } from "@/components/product-card"
import type { Product } from "@/lib/data"
import { SlidersHorizontal, Grid3X3, LayoutGrid } from "lucide-react"
import { Button } from "@/components/ui/button"

interface ShopTabsProps {
  products: Product[]
}

const tabs = [
  { id: "all", label: "All" },
  { id: "men", label: "Men" },
  { id: "women", label: "Women" },
  { id: "kids", label: "Kids" },
]

export function ShopTabs({ products }: ShopTabsProps) {
  const [activeTab, setActiveTab] = useState("all")
  const [gridSize, setGridSize] = useState<"normal" | "large">("normal")

  // Filter products based on tab (simulated)
  const filteredProducts = products

  return (
    <section className="py-8 md:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Tabs & Filters */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          {/* Category Tabs */}
          <div className="flex items-center gap-1 p-1 bg-secondary rounded-lg">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "relative px-4 py-2 text-sm font-medium rounded-md transition-colors",
                  activeTab === tab.id ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-primary rounded-md"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            ))}
          </div>

          {/* View Options */}
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              className="border-border hover:border-primary hover:text-primary bg-transparent"
            >
              <SlidersHorizontal className="h-4 w-4 mr-2" />
              Filters
            </Button>
            <div className="flex items-center border border-border rounded-lg overflow-hidden">
              <button
                onClick={() => setGridSize("normal")}
                className={cn(
                  "p-2 transition-colors",
                  gridSize === "normal" ? "bg-primary text-primary-foreground" : "hover:bg-secondary",
                )}
                aria-label="Normal grid"
              >
                <Grid3X3 className="h-4 w-4" />
              </button>
              <button
                onClick={() => setGridSize("large")}
                className={cn(
                  "p-2 transition-colors",
                  gridSize === "large" ? "bg-primary text-primary-foreground" : "hover:bg-secondary",
                )}
                aria-label="Large grid"
              >
                <LayoutGrid className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className={cn(
            "grid gap-4 md:gap-6",
            gridSize === "normal"
              ? "grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
              : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
          )}
        >
          {filteredProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </motion.div>

        {/* Load More */}
        <div className="mt-12 text-center">
          <Button
            variant="outline"
            size="lg"
            className="border-border hover:border-primary hover:text-primary bg-transparent"
          >
            Load More Products
          </Button>
        </div>
      </div>
    </section>
  )
}
