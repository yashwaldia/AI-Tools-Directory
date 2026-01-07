import Link from 'next/link'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

interface CategoryChipProps {
  category: {
    id: number
    name: string
    slug: string
  }
  active?: boolean
}

export function CategoryChip({ category, active = false }: CategoryChipProps) {
  return (
    <Link href={`/categories/${category.slug}`}>
      <Badge
        variant={active ? 'default' : 'secondary'}
        className={cn(
          'cursor-pointer transition-all hover:scale-105',
          active && 'bg-primary text-primary-foreground'
        )}
      >
        {category.name}
      </Badge>
    </Link>
  )
}
