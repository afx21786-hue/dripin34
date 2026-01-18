export interface Shop {
  id: string
  name: string
  tagline: string
  logo: string
  heroImage: string
  category: string
  rating: number
  followers: number
  featuredProducts: Product[]
}

export interface Product {
  id: string
  name: string
  price: number
  salePrice?: number
  image: string
  sizes: string[]
  inStock: boolean
  shopId: string
}

export const shops: Shop[] = [
  {
    id: "void-studios",
    name: "VOID STUDIOS",
    tagline: "Minimalist streetwear for the bold",
    logo: "/v-logo-minimal-black.jpg",
    heroImage: "/dark-streetwear-fashion-editorial-model-in-black-j.jpg",
    category: "Streetwear",
    rating: 4.9,
    followers: 12400,
    featuredProducts: [
      {
        id: "v1",
        name: "Oversized Void Tee",
        price: 89,
        image: "/black-oversized-tshirt-minimal-streetwear.jpg",
        sizes: ["S", "M", "L", "XL"],
        inStock: true,
        shopId: "void-studios",
      },
      {
        id: "v2",
        name: "Tech Cargo Pants",
        price: 145,
        image: "/black-cargo-pants-tech-streetwear.jpg",
        sizes: ["S", "M", "L"],
        inStock: true,
        shopId: "void-studios",
      },
      {
        id: "v3",
        name: "Stealth Hoodie",
        price: 175,
        salePrice: 140,
        image: "/black-hoodie-minimal-streetwear.jpg",
        sizes: ["M", "L", "XL"],
        inStock: true,
        shopId: "void-studios",
      },
      {
        id: "v4",
        name: "Shadow Cap",
        price: 55,
        image: "/black-cap-minimal.jpg",
        sizes: ["ONE SIZE"],
        inStock: true,
        shopId: "void-studios",
      },
    ],
  },
  {
    id: "neon-district",
    name: "NEON DISTRICT",
    tagline: "Future-forward fashion",
    logo: "/n-logo-neon-green-futuristic.jpg",
    heroImage: "/futuristic-streetwear-neon-lights-fashion-editoria.jpg",
    category: "Tech Wear",
    rating: 4.8,
    followers: 8900,
    featuredProducts: [
      {
        id: "n1",
        name: "Reflective Runner Jacket",
        price: 220,
        image: "/reflective-jacket-techwear.jpg",
        sizes: ["S", "M", "L"],
        inStock: true,
        shopId: "neon-district",
      },
      {
        id: "n2",
        name: "Glow Stripe Pants",
        price: 165,
        image: "/techwear-pants-with-reflective-stripes.jpg",
        sizes: ["M", "L", "XL"],
        inStock: true,
        shopId: "neon-district",
      },
      {
        id: "n3",
        name: "Cyber Vest",
        price: 195,
        image: "/utility-vest-techwear-black.jpg",
        sizes: ["S", "M", "L"],
        inStock: false,
        shopId: "neon-district",
      },
      {
        id: "n4",
        name: "LED Accent Sneakers",
        price: 280,
        image: "/black-sneakers-with-led-accents.jpg",
        sizes: ["40", "41", "42", "43"],
        inStock: true,
        shopId: "neon-district",
      },
    ],
  },
  {
    id: "raw-luxury",
    name: "RAW LUXURY",
    tagline: "Understated elegance, raw edge",
    logo: "/rl-logo-luxury-minimal-gold.jpg",
    heroImage: "/luxury-streetwear-fashion-editorial-cream-and-blac.jpg",
    category: "Luxury",
    rating: 4.9,
    followers: 23500,
    featuredProducts: [
      {
        id: "r1",
        name: "Cashmere Blend Coat",
        price: 890,
        image: "/luxury-cashmere-coat-black.jpg",
        sizes: ["S", "M", "L"],
        inStock: true,
        shopId: "raw-luxury",
      },
      {
        id: "r2",
        name: "Silk Jersey Tee",
        price: 220,
        image: "/placeholder.svg?height=400&width=300",
        sizes: ["XS", "S", "M", "L"],
        inStock: true,
        shopId: "raw-luxury",
      },
      {
        id: "r3",
        name: "Tailored Wide Leg",
        price: 445,
        image: "/placeholder.svg?height=400&width=300",
        sizes: ["S", "M", "L"],
        inStock: true,
        shopId: "raw-luxury",
      },
      {
        id: "r4",
        name: "Leather Clutch",
        price: 380,
        image: "/placeholder.svg?height=400&width=300",
        sizes: ["ONE SIZE"],
        inStock: true,
        shopId: "raw-luxury",
      },
    ],
  },
  {
    id: "urban-archive",
    name: "URBAN ARCHIVE",
    tagline: "Curated vintage meets modern",
    logo: "/placeholder.svg?height=80&width=80",
    heroImage: "/placeholder.svg?height=600&width=800",
    category: "Vintage",
    rating: 4.7,
    followers: 6700,
    featuredProducts: [
      {
        id: "u1",
        name: "90s Bomber Jacket",
        price: 320,
        salePrice: 256,
        image: "/placeholder.svg?height=400&width=300",
        sizes: ["M", "L", "XL"],
        inStock: true,
        shopId: "urban-archive",
      },
      {
        id: "u2",
        name: "Archive Denim",
        price: 185,
        image: "/placeholder.svg?height=400&width=300",
        sizes: ["30", "32", "34"],
        inStock: true,
        shopId: "urban-archive",
      },
      {
        id: "u3",
        name: "Retro Logo Tee",
        price: 75,
        image: "/placeholder.svg?height=400&width=300",
        sizes: ["S", "M", "L", "XL"],
        inStock: true,
        shopId: "urban-archive",
      },
      {
        id: "u4",
        name: "Classic Canvas Sneakers",
        price: 120,
        image: "/placeholder.svg?height=400&width=300",
        sizes: ["40", "41", "42", "43", "44"],
        inStock: true,
        shopId: "urban-archive",
      },
    ],
  },
  {
    id: "concrete-jungle",
    name: "CONCRETE JUNGLE",
    tagline: "Street-ready essentials",
    logo: "/placeholder.svg?height=80&width=80",
    heroImage: "/placeholder.svg?height=600&width=800",
    category: "Streetwear",
    rating: 4.6,
    followers: 15200,
    featuredProducts: [
      {
        id: "c1",
        name: "City Block Hoodie",
        price: 125,
        image: "/placeholder.svg?height=400&width=300",
        sizes: ["S", "M", "L", "XL"],
        inStock: true,
        shopId: "concrete-jungle",
      },
      {
        id: "c2",
        name: "Utility Cargo Shorts",
        price: 95,
        image: "/placeholder.svg?height=400&width=300",
        sizes: ["S", "M", "L"],
        inStock: true,
        shopId: "concrete-jungle",
      },
      {
        id: "c3",
        name: "Graffiti Print Tee",
        price: 65,
        image: "/placeholder.svg?height=400&width=300",
        sizes: ["M", "L", "XL"],
        inStock: true,
        shopId: "concrete-jungle",
      },
      {
        id: "c4",
        name: "Skate Deck Backpack",
        price: 145,
        image: "/placeholder.svg?height=400&width=300",
        sizes: ["ONE SIZE"],
        inStock: true,
        shopId: "concrete-jungle",
      },
    ],
  },
  {
    id: "after-hours",
    name: "AFTER HOURS",
    tagline: "Nightlife-inspired fashion",
    logo: "/placeholder.svg?height=80&width=80",
    heroImage: "/placeholder.svg?height=600&width=800",
    category: "Nightlife",
    rating: 4.8,
    followers: 9800,
    featuredProducts: [
      {
        id: "a1",
        name: "Satin Club Shirt",
        price: 155,
        image: "/placeholder.svg?height=400&width=300",
        sizes: ["S", "M", "L"],
        inStock: true,
        shopId: "after-hours",
      },
      {
        id: "a2",
        name: "Slim Fit Trousers",
        price: 180,
        image: "/placeholder.svg?height=400&width=300",
        sizes: ["S", "M", "L", "XL"],
        inStock: true,
        shopId: "after-hours",
      },
      {
        id: "a3",
        name: "Chain Detail Belt",
        price: 85,
        image: "/placeholder.svg?height=400&width=300",
        sizes: ["ONE SIZE"],
        inStock: true,
        shopId: "after-hours",
      },
      {
        id: "a4",
        name: "Leather Chelsea Boots",
        price: 295,
        image: "/placeholder.svg?height=400&width=300",
        sizes: ["40", "41", "42", "43", "44"],
        inStock: true,
        shopId: "after-hours",
      },
    ],
  },
]

export const categories = [
  { id: "clothes", name: "Clothes", count: 234 },
  { id: "shoes", name: "Shoes", count: 89 },
  { id: "accessories", name: "Accessories", count: 156 },
  { id: "surplus", name: "Surplus & All", count: 67 },
]
