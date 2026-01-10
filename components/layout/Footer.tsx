'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Separator } from '@/components/ui/separator'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { 
  Github, 
  Twitter, 
  Linkedin, 
  Mail, 
  MessageSquare, 
  Sparkles, 
  Image, 
  PenTool,
  Code,
  Video,
  Music
} from 'lucide-react'
import type { NavSection } from '@/types'


// Footer navigation configuration
const footerNavigation: NavSection[] = [
  {
    title: 'Company',
    items: [
      { label: 'About Us', href: '/about' },
      { label: 'Contact', href: '/contact' },
      { label: 'Advertise', href: '/advertise' },
      { label: 'Submit Tool', href: '/submit' },
    ],
  },
  {
    title: 'Resources',
    items: [
      { label: 'Blog', href: '/blog' },
      { label: 'Guides', href: '/guides' },
      { label: 'API Documentation', href: '/api' },
      { label: 'Comparison Tool', href: '/compare' },
    ],
  },
  {
    title: 'Legal',
    items: [
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Service', href: '/terms' },
      { label: 'Cookie Policy', href: '/cookies' },
      { label: 'DMCA', href: '/dmca' },
    ],
  },
]


// Popular categories with icons
const popularCategories = [
  { 
    label: 'AI Chat & Assistants', 
    href: '/categories/ai-chat-assistants',
    icon: MessageSquare 
  },
  { 
    label: 'AI Writing Tools', 
    href: '/categories/ai-writing-tools',
    icon: PenTool 
  },
  { 
    label: 'AI Image Generation', 
    href: '/categories/ai-image-generation',
    icon: Image 
  },
  { 
    label: 'AI Video Tools', 
    href: '/categories/ai-video-tools',
    icon: Video 
  },
  { 
    label: 'AI Code Assistants', 
    href: '/categories/ai-code-assistants',
    icon: Code 
  },
  { 
    label: 'AI Audio & Music', 
    href: '/categories/ai-audio-music',
    icon: Music 
  },
]


// Social media links
const socialLinks = [
  { 
    name: 'Twitter', 
    href: 'https://twitter.com/aitoolsdirectory', 
    icon: Twitter,
    label: 'Follow us on Twitter'
  },
  { 
    name: 'GitHub', 
    href: 'https://github.com/yourusername/ai-tools-directory', 
    icon: Github,
    label: 'Star us on GitHub'
  },
  { 
    name: 'LinkedIn', 
    href: 'https://linkedin.com/company/aitoolsdirectory', 
    icon: Linkedin,
    label: 'Connect on LinkedIn'
  },
  { 
    name: 'Email', 
    href: 'mailto:hello@aitoolsdirectory.com', 
    icon: Mail,
    label: 'Send us an email'
  },
]


export function Footer() {
  // ✅ OFFICIAL SOLUTION: Use useState + useEffect (only runs in browser)
  const [currentYear, setCurrentYear] = useState('2026')
  
  useEffect(() => {
    // This only runs in the browser, not during server render
    setCurrentYear(new Date().getFullYear().toString())
  }, [])


  return (
    <footer className="border-t bg-muted/50">
      <div className="container mx-auto max-w-7xl px-4 py-12 md:py-16">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-5">
          {/* Company, Resources, Legal Sections */}
          {footerNavigation.map((section) => (
            <div key={section.title}>
              <h3 className="mb-4 text-sm font-semibold">{section.title}</h3>
              <ul className="space-y-3 text-sm">
                {section.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-muted-foreground transition-colors hover:text-foreground hover:underline"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}


          {/* Popular Categories Section - Spans 2 columns on large screens */}
          <div className="col-span-2 lg:col-span-2">
            <h3 className="mb-4 text-sm font-semibold">Popular Categories</h3>
            <ul className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
              {popularCategories.map((category) => {
                const Icon = category.icon
                return (
                  <li key={category.href}>
                    <Link
                      href={category.href}
                      className="flex items-center text-muted-foreground transition-colors hover:text-foreground group"
                    >
                      <Icon className="mr-2 h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                      <span className="group-hover:underline">{category.label}</span>
                    </Link>
                  </li>
                )
              })}
            </ul>
            
            {/* View All Categories Link */}
            <div className="mt-4">
              <Button asChild variant="outline" size="sm" className="w-full sm:w-auto">
                <Link href="/categories">
                  <Sparkles className="mr-2 h-4 w-4" />
                  View All 50+ Categories
                </Link>
              </Button>
            </div>
          </div>
        </div>


        <Separator className="my-8" />


        {/* Bottom Bar */}
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          {/* Copyright */}
          <div className="flex flex-col items-center gap-2 md:items-start">
            <Link href="/" className="flex items-center space-x-2 transition-opacity hover:opacity-80">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <span className="text-sm font-bold">AI</span>
              </div>
              <span className="text-sm font-semibold">AI Tools Directory</span>
            </Link>
            <p className="text-xs text-muted-foreground">
              © {currentYear} AI Tools Directory. All rights reserved.
            </p>
          </div>


          {/* Social Links */}
          <div className="flex items-center gap-2">
            {socialLinks.map((social) => {
              const Icon = social.icon
              return (
                <Button
                  key={social.name}
                  asChild
                  variant="ghost"
                  size="icon"
                  className="h-9 w-9"
                >
                  <Link
                    href={social.href}
                    target={social.href.startsWith('http') ? '_blank' : undefined}
                    rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    aria-label={social.label}
                  >
                    <Icon className="h-4 w-4" />
                  </Link>
                </Button>
              )
            })}
          </div>
        </div>


        {/* Trust Badges / Additional Info */}
        <div className="mt-8 border-t pt-8 text-center">
          <p className="text-xs text-muted-foreground">
            Discover and compare 5,000+ AI tools across 50+ categories. Updated daily with the latest AI innovations.
          </p>
        </div>
      </div>
    </footer>
  )
}
