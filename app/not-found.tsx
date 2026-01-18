import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <main className="min-h-screen bg-background flex flex-col">
      <Header />
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center px-4">
          <h1 className="text-8xl md:text-9xl font-bold tracking-tighter text-primary">404</h1>
          <h2 className="text-2xl md:text-3xl font-bold mt-4">Page Not Found</h2>
          <p className="text-muted-foreground mt-2 max-w-md mx-auto">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
            <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90">
              <Link href="/">Go Home</Link>
            </Button>
            <Button asChild variant="outline" className="border-border bg-transparent">
              <Link href="/section/clothes">Browse Shops</Link>
            </Button>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  )
}
