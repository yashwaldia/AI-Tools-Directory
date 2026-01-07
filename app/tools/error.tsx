'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { AlertCircle } from 'lucide-react'

export default function ToolsError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <>
      <Header />
      <div className="flex min-h-[calc(100vh-128px)] items-center justify-center px-4">
        <div className="text-center">
          <AlertCircle className="mx-auto mb-4 h-16 w-16 text-destructive" />
          <h1 className="mb-2 text-3xl font-bold">Failed to Load Tools</h1>
          <p className="mb-6 text-muted-foreground">
            There was a problem loading the tools. Please try again.
          </p>
          <div className="flex gap-4 justify-center">
            <Button onClick={() => reset()}>
              Try Again
            </Button>
            <Button asChild variant="outline">
              <Link href="/">Go Home</Link>
            </Button>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}
