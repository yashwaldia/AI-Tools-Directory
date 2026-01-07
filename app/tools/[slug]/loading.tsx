import { Skeleton } from '@/components/ui/skeleton'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

export default function ToolDetailLoading() {
  return (
    <>
      <Header />
      <main className="min-h-screen py-12">
        <div className="container mx-auto max-w-7xl px-4">
          <Skeleton className="mb-6 h-10 w-32" />

          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <div className="mb-8">
                <div className="mb-4 flex items-start gap-4">
                  <Skeleton className="h-16 w-16 rounded-lg" />
                  <div className="flex-1 space-y-3">
                    <Skeleton className="h-10 w-3/4" />
                    <Skeleton className="h-6 w-full" />
                  </div>
                </div>
                <div className="flex flex-wrap gap-4">
                  <Skeleton className="h-6 w-24" />
                  <Skeleton className="h-6 w-20" />
                  <Skeleton className="h-6 w-16" />
                  <Skeleton className="h-6 w-32" />
                </div>
              </div>

              <div className="space-y-8">
                <div className="rounded-lg border p-6">
                  <Skeleton className="mb-4 h-8 w-32" />
                  <Skeleton className="mb-2 h-4 w-full" />
                  <Skeleton className="mb-2 h-4 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                </div>

                <div className="rounded-lg border p-6">
                  <Skeleton className="mb-4 h-8 w-40" />
                  <div className="space-y-2">
                    {[...Array(5)].map((_, i) => (
                      <Skeleton key={i} className="h-4 w-full" />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="rounded-lg border p-6">
                <Skeleton className="mb-2 h-4 w-20" />
                <Skeleton className="mb-6 h-10 w-32" />
                <Skeleton className="mb-3 h-12 w-full" />
                <Skeleton className="h-10 w-full" />
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}