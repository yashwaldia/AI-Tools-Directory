import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ToolGrid } from '@/components/tools/ToolGrid'
import { ToolWithCategorySerialized } from '@/types'
import { ArrowRight } from 'lucide-react'

interface FeaturedToolsProps {
  tools: ToolWithCategorySerialized[]
}


export function FeaturedTools({ tools }: FeaturedToolsProps) {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto max-w-7xl px-4">
        {/* Section Header */}
        <div className="mb-12 flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Featured AI Tools</h2>
            <p className="mt-2 text-muted-foreground">
              Top-rated tools handpicked by our team
            </p>
          </div>
          <Button asChild variant="ghost">
            <Link href="/tools">
              View All
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* Tools Grid */}
        <ToolGrid tools={tools} emptyMessage="No featured tools available." />
      </div>
    </section>
  )
}
