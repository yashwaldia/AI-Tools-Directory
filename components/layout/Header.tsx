'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Search, Menu, Sparkles, GitCompare, FolderTree, FileText, Plus } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { NavItem } from '@/types'


// Navigation configuration
const mainNavigation: NavItem[] = [
  {
    label: 'Browse Tools',
    href: '/tools',
    icon: Sparkles,
  },
  {
    label: 'Compare',
    href: '/compare',
    icon: GitCompare,
  },
  {
    label: 'Categories',
    href: '/categories',
    icon: FolderTree,
  },
  {
    label: 'Blog',
    href: '/blog',
    icon: FileText,
  },
]


export function Header() {
  const pathname = usePathname()
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')


  // Check if a nav item is active
  const isActiveLink = (href: string) => {
    if (href === '/') return pathname === '/'
    return pathname.startsWith(href)
  }


  // Handle search submission
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      window.location.href = `/tools?search=${encodeURIComponent(searchQuery.trim())}`
      setSearchOpen(false)
      setSearchQuery('')
    }
  }


  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 transition-opacity hover:opacity-80">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <span className="text-xl font-bold">AI</span>
            </div>
            <span className="hidden font-bold sm:inline-block">
              AI Tools Directory
            </span>
          </Link>


          {/* Desktop Navigation */}
          <nav className="hidden items-center space-x-6 md:flex">
            {mainNavigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'text-sm font-medium transition-colors hover:text-foreground relative',
                  isActiveLink(item.href)
                    ? 'text-foreground'
                    : 'text-foreground/60'
                )}
              >
                {item.label}
                {isActiveLink(item.href) && (
                  <span className="absolute -bottom-[17px] left-0 right-0 h-0.5 bg-primary" />
                )}
              </Link>
            ))}
          </nav>


          {/* Right Side Actions */}
          <div className="flex items-center space-x-4">
            {/* Search Button */}
            <Button
              variant="ghost"
              size="icon"
              className="hidden md:flex"
              onClick={() => setSearchOpen(true)}
              aria-label="Search AI tools"
            >
              <Search className="h-5 w-5" />
            </Button>


            {/* Submit Tool CTA */}
            <Button asChild className="hidden md:flex">
              <Link href="/submit">
                <Plus className="mr-2 h-4 w-4" />
                Submit Tool
              </Link>
            </Button>


            {/* Mobile Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                {mainNavigation.map((item) => {
                  const Icon = item.icon
                  return (
                    <DropdownMenuItem key={item.href} asChild>
                      <Link
                        href={item.href}
                        className={cn(
                          'flex w-full items-center',
                          isActiveLink(item.href) && 'bg-accent'
                        )}
                      >
                        {Icon && <Icon className="mr-2 h-4 w-4" />}
                        {item.label}
                      </Link>
                    </DropdownMenuItem>
                  )
                })}
                
                <DropdownMenuSeparator />
                
                <DropdownMenuItem onClick={() => setSearchOpen(true)}>
                  <Search className="mr-2 h-4 w-4" />
                  Search Tools
                </DropdownMenuItem>


                <DropdownMenuSeparator />


                <DropdownMenuItem asChild>
                  <Link href="/submit" className="flex w-full items-center font-medium text-primary">
                    <Plus className="mr-2 h-4 w-4" />
                    Submit Tool
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>


      {/* Search Dialog */}
      <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
        <DialogContent className="sm:max-w-[525px]">
          <DialogHeader>
            <DialogTitle>Search AI Tools</DialogTitle>
            <DialogDescription>
              Search through 5,000+ AI tools by name, category, or feature.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSearch} className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search for AI tools..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
                autoFocus
              />
            </div>
            <div className="flex justify-end space-x-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setSearchOpen(false)
                  setSearchQuery('')
                }}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={!searchQuery.trim()}>
                Search
              </Button>
            </div>
          </form>


          <div className="border-t pt-4">
            <p className="mb-2 text-sm font-medium text-muted-foreground">Popular Searches</p>
            <div className="flex flex-wrap gap-2">
              {['ChatGPT', 'Midjourney', 'Claude', 'Image Generation', 'Writing Tools'].map((term) => (
                <Button
                  key={term}
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSearchQuery(term)
                    handleSearch({ preventDefault: () => {} } as React.FormEvent)
                  }}
                >
                  {term}
                </Button>
              ))}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
