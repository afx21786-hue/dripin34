import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { ShopCarousel } from "@/components/shop-carousel"
import { CategoryNav } from "@/components/category-nav"
import { Footer } from "@/components/footer"
import { shops } from "@/lib/data"

export default function HomePage() {
  // Get different shop selections for each section
  const featuredShops = shops.slice(0, 4)
  const newDrops = shops.slice(2, 6)
  const trendingBrands = [...shops].reverse().slice(0, 4)

  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />

      <div id="featured-shops">
        <ShopCarousel title="Featured Shops" subtitle="Curated brands for the discerning eye" shops={featuredShops} />
      </div>

      <ShopCarousel title="New Drops" subtitle="Fresh arrivals from trending brands" shops={newDrops} />

      <CategoryNav />

      <ShopCarousel title="Trending Brands" subtitle="What the community is loving" shops={trendingBrands} />

      <Footer />
    </main>
  )
}
