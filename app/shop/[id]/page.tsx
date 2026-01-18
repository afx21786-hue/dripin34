import { notFound } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ShopHeader } from "@/components/shop-header"
import { ShopTabs } from "@/components/shop-tabs"
import { ShopChat } from "@/components/shop-chat"
import { shops } from "@/lib/data"

interface ShopPageProps {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: ShopPageProps) {
  const { id } = await params
  const shop = shops.find((s) => s.id === id)

  if (!shop) {
    return { title: "Shop Not Found" }
  }

  return {
    title: `${shop.name} | DRIPIN`,
    description: shop.tagline,
  }
}

export default async function ShopPage({ params }: ShopPageProps) {
  const { id } = await params
  const shop = shops.find((s) => s.id === id)

  if (!shop) {
    notFound()
  }

  // Duplicate products to simulate more inventory
  const allProducts = [...shop.featuredProducts, ...shop.featuredProducts, ...shop.featuredProducts]

  return (
    <main className="min-h-screen bg-background">
      <Header />
      <div className="pt-16 md:pt-20">
        <ShopHeader shop={shop} />
        <ShopTabs products={allProducts} />
      </div>
      <Footer />
      <ShopChat shopName={shop.name} shopLogo={shop.logo} />
    </main>
  )
}
