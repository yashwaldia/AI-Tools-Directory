// components/compare/ToolSelectorCard.tsx
'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { RatingStars } from '@/components/tools/RatingStars'
import { formatPrice } from '@/lib/utils'
import { Check } from 'lucide-react'

interface ToolSelectorCardProps {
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
  position: 'first' | 'second'
  title: string
}

export function ToolSelectorCard({ tools, position, title }: ToolSelectorCardProps) {
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null)

  // Load selection from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('compare-tools')
    if (stored) {
      try {
        const data = JSON.parse(stored)
        if (data[position]) {
          setSelectedSlug(data[position])
        }
      } catch (e) {
        console.error('Failed to parse compare-tools from localStorage')
      }
    }
  }, [position])

  const handleToolSelect = (toolSlug: string) => {
    // Toggle selection (click again to deselect)
    if (selectedSlug === toolSlug) {
      setSelectedSlug(null)
      // Remove from localStorage
      const stored = localStorage.getItem('compare-tools') || '{}'
      const data = JSON.parse(stored)
      delete data[position]
      localStorage.setItem('compare-tools', JSON.stringify(data))
    } else {
      setSelectedSlug(toolSlug)
      // Store in localStorage
      const stored = localStorage.getItem('compare-tools') || '{}'
      const data = JSON.parse(stored)
      data[position] = toolSlug
      localStorage.setItem('compare-tools', JSON.stringify(data))
    }
  }

  return (
    <div className="rounded-lg border bg-card p-6">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold">{title}</h3>
        {selectedSlug && (
          <span className="flex items-center gap-1 rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
            <Check className="h-3 w-3" />
            Selected
          </span>
        )}
      </div>
      
      <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2">
        {tools.map((tool) => {
          const isSelected = selectedSlug === tool.slug
          
          return (
            <button
              key={tool.id}
              onClick={() => handleToolSelect(tool.slug)}
              className={`group relative flex w-full items-center gap-3 rounded-lg border p-3 text-left transition-all ${
                isSelected
                  ? 'border-primary bg-primary/5 shadow-md ring-2 ring-primary/20'
                  : 'border-border bg-background hover:border-primary hover:shadow-md'
              }`}
            >
              {/* Selection Checkmark Badge */}
              {isSelected && (
                <div className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm">
                  <Check className="h-4 w-4" />
                </div>
              )}

              {/* Logo */}
              {tool.logoUrl ? (
                <div className={`h-12 w-12 flex-shrink-0 rounded-lg p-2 ${
                  isSelected ? 'bg-background' : 'bg-muted'
                }`}>
                  <img 
                    src={tool.logoUrl} 
                    alt={tool.toolName}
                    className="h-full w-full object-contain"
                  />
                </div>
              ) : (
                <div className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg text-lg font-bold ${
                  isSelected 
                    ? 'bg-primary/20 text-primary' 
                    : 'bg-primary/10 text-primary'
                }`}>
                  {tool.toolName.charAt(0)}
                </div>
              )}

              {/* Info */}
              <div className="flex-1 overflow-hidden">
                <h4 className={`truncate font-semibold ${
                  isSelected ? 'text-primary' : 'group-hover:text-primary'
                }`}>
                  {tool.toolName}
                </h4>
                
                {/* Rating */}
                {tool.overallRating && (
                  <div className="my-1">
                    <RatingStars 
                      rating={tool.overallRating} 
                      totalReviews={tool.totalReviews || 0}
                      size="sm"
                      showNumber={false}
                    />
                  </div>
                )}
                
                {/* Category & Pricing */}
                <div className="flex items-center gap-2 text-xs">
                  <span className="truncate text-muted-foreground">
                    {tool.category?.name || 'AI Tool'}
                  </span>
                  <span className="text-muted-foreground">•</span>
                  <span className="font-medium text-primary">
                    {tool.pricingModel === 'free' && 'Free'}
                    {tool.pricingModel === 'freemium' && 'Freemium'}
                    {tool.pricingModel === 'paid' && tool.currentPriceUsd 
                      ? formatPrice(tool.currentPriceUsd) + '/mo'
                      : 'Paid'}
                  </span>
                </div>
              </div>

              {/* Arrow or Selection Indicator */}
              <span className={`transition-transform ${
                isSelected 
                  ? 'text-primary font-bold' 
                  : 'text-muted-foreground group-hover:text-primary'
              }`}>
                {isSelected ? '✓' : '→'}
              </span>
            </button>
          )
        })}
      </div>

      <Link
        href="/tools"
        className="mt-4 block text-center text-sm text-primary hover:underline"
      >
        View all {tools.length}+ tools →
      </Link>
    </div>
  )
}
