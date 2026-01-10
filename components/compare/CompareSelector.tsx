// components/compare/CompareSelector.tsx
'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Search, ArrowRight } from 'lucide-react'
import { ToolSelectorCard } from './ToolSelectorCard'

interface CompareSelectorProps {
  tools: Array<{
    id: number
    toolName: string
    slug: string
    logoUrl: string | null
    overallRating: number | null
    totalReviews: number | null
    pricingModel: string
    currentPriceUsd: number | null
    category: {
      name: string
      slug: string
    } | null
  }>
}

export function CompareSelector({ tools }: CompareSelectorProps) {
  const router = useRouter()
  const [selections, setSelections] = useState<{ first?: string; second?: string }>({})

  // Monitor localStorage for selection changes
  useEffect(() => {
    const checkSelections = () => {
      const stored = localStorage.getItem('compare-tools')
      if (stored) {
        try {
          const data = JSON.parse(stored)
          setSelections(data)
        } catch (e) {
          console.error('Failed to parse selections')
        }
      } else {
        setSelections({})
      }
    }

    checkSelections()
    const interval = setInterval(checkSelections, 300)
    return () => clearInterval(interval)
  }, [])

  const handleCompare = () => {
    if (selections.first && selections.second && selections.first !== selections.second) {
      router.push(`/compare/${selections.first}-vs-${selections.second}`)
    }
  }

  const canCompare = selections.first && selections.second && selections.first !== selections.second
  const selectedCount = (selections.first ? 1 : 0) + (selections.second ? 1 : 0)

  const getToolName = (slug: string | undefined) => {
    if (!slug) return null
    const tool = tools.find(t => t.slug === slug)
    return tool?.toolName || slug
  }

  return (
    <>
      {/* Sticky Compare Button */}
      {canCompare && (
        <div className="fixed bottom-0 left-0 right-0 z-50 border-t bg-background/95 p-4 shadow-2xl backdrop-blur-sm">
          <div className="container mx-auto max-w-6xl">
            <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
              <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3">
                <span className="text-sm font-semibold">
                  {selectedCount} of 2 selected
                </span>
                {selections.first && (
                  <span className="rounded-full bg-primary/10 px-3 py-1.5 text-sm font-medium text-primary">
                    {getToolName(selections.first)}
                  </span>
                )}
                {selections.second && (
                  <span className="rounded-full bg-secondary/10 px-3 py-1.5 text-sm font-medium text-secondary">
                    {getToolName(selections.second)}
                  </span>
                )}
              </div>
              <button
                onClick={handleCompare}
                className="flex items-center gap-2 rounded-lg bg-primary px-8 py-3 font-bold text-primary-foreground shadow-lg transition-all hover:scale-105 hover:bg-primary/90 hover:shadow-xl"
              >
                Compare Now
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Selection Progress Indicator */}
      <section className="py-8">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="mx-auto flex max-w-md items-center justify-center gap-4">
            <div className={`flex h-14 w-14 items-center justify-center rounded-full border-2 text-lg font-bold transition-all duration-300 ${
              selections.first 
                ? 'scale-110 border-primary bg-primary text-primary-foreground shadow-lg' 
                : 'border-dashed border-muted-foreground text-muted-foreground'
            }`}>
              {selections.first ? '✓' : '1'}
            </div>
            
            <div className="flex flex-col items-center">
              <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Select 2 tools
              </span>
              <div className="mt-1 flex gap-1">
                <div className={`h-2 w-8 rounded-full transition-all duration-300 ${
                  selections.first ? 'bg-primary' : 'bg-muted'
                }`} />
                <div className={`h-2 w-8 rounded-full transition-all duration-300 ${
                  selections.second ? 'bg-primary' : 'bg-muted'
                }`} />
              </div>
            </div>
            
            <div className={`flex h-14 w-14 items-center justify-center rounded-full border-2 text-lg font-bold transition-all duration-300 ${
              selections.second 
                ? 'scale-110 border-secondary bg-secondary text-secondary-foreground shadow-lg' 
                : 'border-dashed border-muted-foreground text-muted-foreground'
            }`}>
              {selections.second ? '✓' : '2'}
            </div>
          </div>
        </div>
      </section>

      {/* Tool Selection Grid */}
      <section className="pb-32 pt-4">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="mb-8 text-center">
            <h2 className="mb-2 text-3xl font-bold">Select Tools to Compare</h2>
            <p className="text-muted-foreground">
              <span className="inline-flex items-center gap-2 rounded-full bg-muted px-4 py-1.5 text-sm font-medium">
                💡 Click to select • Click again to deselect
              </span>
            </p>
          </div>

          <div className="relative mb-12 grid gap-6 md:grid-cols-2">
            <ToolSelectorCard 
              tools={tools} 
              position="first"
              title="Select First Tool"
            />

            <div className="hidden items-center justify-center md:absolute md:left-1/2 md:top-1/2 md:z-10 md:flex md:-translate-x-1/2 md:-translate-y-1/2">
              <div className="rounded-full bg-primary p-4 text-primary-foreground shadow-xl">
                <span className="text-xl font-bold">VS</span>
              </div>
            </div>

            <ToolSelectorCard 
              tools={tools} 
              position="second"
              title="Select Second Tool"
            />
          </div>

          {/* Search Alternative */}
          <div className="rounded-lg border bg-card p-8 text-center">
            <Search className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
            <h3 className="mb-2 text-xl font-semibold">Can't find your tool?</h3>
            <p className="mb-4 text-muted-foreground">
              Search our full database of AI tools
            </p>
            <Link 
              href="/tools"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              <Search className="h-4 w-4" />
              Browse All Tools
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
