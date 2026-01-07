import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Search, Menu } from 'lucide-react'

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <span className="text-xl font-bold">AI</span>
          </div>
          <span className="hidden font-bold sm:inline-block">
            AI Tools Directory
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center space-x-6 md:flex">
          <Link
            href="/tools"
            className="text-sm font-medium text-foreground/60 transition-colors hover:text-foreground"
          >
            Browse Tools
          </Link>
          <Link
            href="/compare"
            className="text-sm font-medium text-foreground/60 transition-colors hover:text-foreground"
          >
            Compare
          </Link>
          <Link
            href="/categories"
            className="text-sm font-medium text-foreground/60 transition-colors hover:text-foreground"
          >
            Categories
          </Link>
          <Link
            href="/blog"
            className="text-sm font-medium text-foreground/60 transition-colors hover:text-foreground"
          >
            Blog
          </Link>
        </nav>

        {/* Right Side Actions */}
        <div className="flex items-center space-x-4">
          {/* Search Button */}
          <Button variant="ghost" size="icon" className="hidden md:flex">
            <Search className="h-5 w-5" />
            <span className="sr-only">Search</span>
          </Button>

          {/* Submit Tool CTA */}
          <Button asChild className="hidden md:flex">
            <Link href="/submit">Submit Tool</Link>
          </Button>

          {/* Mobile Menu Button */}
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="h-5 w-5" />
            <span className="sr-only">Menu</span>
          </Button>
        </div>
      </div>
    </header>
  )
}
