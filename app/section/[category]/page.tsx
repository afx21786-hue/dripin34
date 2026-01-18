import { notFound } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { SectionHero } from "@/components/section-hero"
import { ShopGrid } from "@/components/shop-grid"
import { shops } from "@/lib/data"

interface SectionPageProps {
  params: Promise<{ category: string }>
}

const sectionData: Record<
  string,
  {
    title: string
    subtitle: string
    description: string
  }
> = {
  clothes: {
    title: "Clothes",
    subtitle: "Curated Apparel",
    description: "Discover premium streetwear, luxury basics, and statement pieces from independent brands.",
  },
  shoes: {
    title: "Shoes",
    subtitle: "Step Into Style",
    description: "From sneakers to boots, find your perfect pair from the best footwear brands.",
  },
  accessories: {
    title: "Accessories",
    subtitle: "Complete The Look",
    description: "Bags, jewelry, hats, and more to elevate any outfit.",
  },
  surplus: {
    title: "Surplus & All",
    subtitle: "Hidden Gems",
    description: "Clearance, overstocks, limited drops, and mixed inventory at unbeatable prices.",
  },
}

export async function generateMetadata({ params }: SectionPageProps) {
  const { category } = await params
  const section = sectionData[category]

  if (!section) {
    return { title: "Section Not Found" }
  }

  return {
    title: `${section.title} | DRIPIN`,
    description: section.description,
  }
}

export default async function SectionPage({ params }: SectionPageProps) {
  const { category } = await params
  const section = sectionData[category]

  if (!section) {
    notFound()
  }

  // Filter shops based on category (simulated)
  const categoryShops = shops

  return (
    <main className="min-h-screen bg-background">
      <Header />
      <div className="pt-16 md:pt-20">
        <SectionHero title={section.title} subtitle={section.subtitle} description={section.description} />
        <ShopGrid shops={categoryShops} />
      </div>
      <Footer />
    </main>
  )
}
