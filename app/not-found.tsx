import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { FileQuestion } from 'lucide-react'

export default function NotFound() {
  return (
    <>
      <Header />
      <div className="flex min-h-[calc(100vh-128px)] items-center justify-center px-4">
        <div className="text-center">
          <FileQuestion className="mx-auto mb-4 h-24 w-24 text-muted-foreground" />
          <h1 className="mb-2 text-6xl font-bold">404</h1>
          <h2 className="mb-4 text-2xl font-semibold">Page Not Found</h2>
          <p className="mb-8 text-muted-foreground">
            The page you're looking for doesn't exist or has been moved.
          </p>
          <div className="flex gap-4 justify-center">
            <Button asChild>
              <Link href="/">Go Home</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/tools">Browse Tools</Link>
            </Button>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}
