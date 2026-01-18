import { notFound } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProductDetail } from "@/components/product-detail"
import { shops } from "@/lib/data"

interface ProductPageProps {
  params: Promise<{ id: string }>
}

// Get all products from all shops
function getAllProducts() {
  return shops.flatMap((shop) => shop.featuredProducts.map((product) => ({ ...product, shop })))
}

export async function generateMetadata({ params }: ProductPageProps) {
  const { id } = await params
  const allProducts = getAllProducts()
  const productData = allProducts.find((p) => p.id === id)

  if (!productData) {
    return { title: "Product Not Found" }
  }

  return {
    title: `${productData.name} | DRIPIN`,
    description: `Shop ${productData.name} from ${productData.shop.name} on DRIPIN.`,
  }
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params
  const allProducts = getAllProducts()
  const productData = allProducts.find((p) => p.id === id)

  if (!productData) {
    notFound()
  }

  const { shop, ...product } = productData

  // Get related products from the same shop
  const relatedProducts = shop.featuredProducts.filter((p) => p.id !== product.id)

  return (
    <main className="min-h-screen bg-background">
      <Header />
      <div className="pt-16 md:pt-20">
        <ProductDetail product={product} shop={shop} relatedProducts={relatedProducts} />
      </div>
      <Footer />
    </main>
  )
}
