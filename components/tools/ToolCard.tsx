'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Star, ExternalLink } from 'lucide-react'
import { ToolWithCategorySerialized } from '@/types'
import { formatPrice, truncate } from '@/lib/utils'
import { useState } from 'react'

interface ToolCardProps {
  tool: ToolWithCategorySerialized
}

export function ToolCard({ tool }: ToolCardProps) {
  const [imageError, setImageError] = useState(false)

  return (
    <Card className="group h-full transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          {/* Tool Logo/Icon - UPDATED TO USE IMAGE */}
          <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary overflow-hidden">
            {tool.logoUrl && !imageError ? (
              <Image
                src={tool.logoUrl}
                alt={`${tool.toolName} logo`}
                fill
                className="object-contain p-1"
                sizes="48px"
                onError={() => setImageError(true)}
              />
            ) : (
              <span className="text-xl font-bold">
                {tool.toolName.charAt(0).toUpperCase()}
              </span>
            )}
          </div>

          {/* Rating */}
          {tool.overallRating && (
            <div className="flex items-center gap-1 text-sm font-medium">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              <span>{tool.overallRating.toFixed(1)}</span>
            </div>
          )}
        </div>

        {/* Tool Name */}
        <div className="mt-3">
          <Link href={`/tools/${tool.slug}`}>
            <h3 className="font-semibold leading-tight transition-colors hover:text-primary">
              {tool.toolName}
            </h3>
          </Link>
        </div>
      </CardHeader>

      <CardContent className="pb-3">
        {/* Description */}
        <p className="text-sm text-muted-foreground">
          {truncate(tool.descriptionShort, 100)}
        </p>

        {/* Category & Pricing */}
        <div className="mt-4 flex items-center gap-2">
          {tool.category && (
            <Badge variant="secondary" className="text-xs">
              {tool.category.name}
            </Badge>
          )}
          <Badge variant="outline" className="text-xs capitalize">
            {tool.pricingModel}
          </Badge>
        </div>

        {/* Price */}
        {tool.currentPriceUsd && Number(tool.currentPriceUsd) > 0 && (
          <p className="mt-2 text-sm font-medium">
            {formatPrice(Number(tool.currentPriceUsd))}/mo
          </p>
        )}
      </CardContent>

      <CardFooter className="pt-0">
        <Button asChild variant="ghost" size="sm" className="w-full">
          <Link href={`/tools/${tool.slug}`}>
            View Details
            <ExternalLink className="ml-2 h-3 w-3" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  )
}
