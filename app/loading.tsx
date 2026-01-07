import { Skeleton } from '@/components/ui/skeleton'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

export default function Loading() {
  return (
    <>
      <Header />
      <main>
        {/* Hero Skeleton */}
        <section className="relative overflow-hidden border-b bg-gradient-to-b from-primary/5 via-background to-background py-20 md:py-28">
          <div className="container mx-auto max-w-7xl px-4">
            <div className="mx-auto max-w-3xl text-center">
              <Skeleton className="mx-auto mb-6 h-8 w-48" />
              <Skeleton className="mx-auto mb-4 h-12 w-full" />
              <Skeleton className="mx-auto mb-6 h-12 w-3/4" />
              <Skeleton className="mx-auto mb-10 h-6 w-2/3" />
              <Skeleton className="mx-auto h-12 w-full max-w-2xl" />
            </div>
          </div>
        </section>

        {/* Featured Tools Skeleton */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto max-w-7xl px-4">
            <Skeleton className="mb-12 h-8 w-64" />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="space-y-4 rounded-lg border p-6">
                  <div className="flex items-start justify-between">
                    <Skeleton className="h-12 w-12 rounded-lg" />
                    <Skeleton className="h-5 w-12" />
                  </div>
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-full" />
                  <div className="flex gap-2">
                    <Skeleton className="h-6 w-16" />
                    <Skeleton className="h-6 w-16" />
                  </div>
                  <Skeleton className="h-9 w-full" />
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
