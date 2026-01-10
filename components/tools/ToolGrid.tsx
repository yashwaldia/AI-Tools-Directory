import { ToolWithCategorySerialized } from '@/types'
import { ToolCard } from './ToolCard'

interface ToolGridProps {
  tools: ToolWithCategorySerialized[]
  emptyMessage?: string
}


export function ToolGrid({ tools, emptyMessage = 'No tools found.' }: ToolGridProps) {
  if (tools.length === 0) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <p className="text-muted-foreground">{emptyMessage}</p>
      </div>
    )
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {tools.map((tool) => (
        <ToolCard key={tool.id} tool={tool} />
      ))}
    </div>
  )
}
