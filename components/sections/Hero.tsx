import { SearchBar } from '@/components/tools/SearchBar'

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b bg-gradient-to-b from-primary/5 via-background to-background py-20 md:py-28">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="mx-auto max-w-3xl text-center">
          {/* Badge */}
          <div className="mb-6 inline-flex items-center rounded-full border bg-background px-3 py-1 text-sm">
            <span className="mr-2">🚀</span>
            <span className="font-medium">Discover the best AI tools</span>
          </div>

          {/* Headline */}
          <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            Find the Perfect{' '}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              AI Tool
            </span>{' '}
            for Your Needs
          </h1>

          {/* Subheadline */}
          <p className="mb-10 text-lg text-muted-foreground md:text-xl">
            Compare 5,000+ AI tools for chat, writing, image generation, and more. 
            Find pricing, reviews, and detailed comparisons.
          </p>

          {/* Search Bar */}
          <SearchBar className="mx-auto max-w-2xl" />

          {/* Stats */}
          <div className="mt-12 flex flex-wrap justify-center gap-8 text-sm">
            <div>
              <div className="text-2xl font-bold">5,000+</div>
              <div className="text-muted-foreground">AI Tools</div>
            </div>
            <div>
              <div className="text-2xl font-bold">50+</div>
              <div className="text-muted-foreground">Categories</div>
            </div>
            <div>
              <div className="text-2xl font-bold">10K+</div>
              <div className="text-muted-foreground">Reviews</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
