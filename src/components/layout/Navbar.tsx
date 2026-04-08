'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Phone, LayoutDashboard, List, Upload, Radio } from 'lucide-react'
import { cn } from '@/lib/utils'

const navLinks = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/live', label: 'Live Call', icon: Radio },
  { href: '/calls', label: 'Call History', icon: List },
  { href: '/upload', label: 'Upload', icon: Upload },
]

export function Navbar() {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-xl items-center mx-auto px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 mr-8 font-semibold">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Phone className="h-4 w-4" />
          </div>
          <span className="hidden sm:inline-block">
            Sahaayak <span className="text-primary">VoiceOps</span>
          </span>
        </Link>

        {/* Nav links */}
        <nav className="flex items-center gap-1">
          {navLinks.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition-colors',
                pathname === href
                  ? 'bg-primary/10 text-primary'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted'
              )}
            >
              <Icon className="h-3.5 w-3.5" />
              {label}
            </Link>
          ))}
        </nav>

        {/* Right side: status indicator */}
        <div className="ml-auto flex items-center gap-2">
          <span className="hidden md:flex items-center gap-1.5 text-xs text-muted-foreground">
            <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
            Backend: localhost:8000
          </span>
        </div>
      </div>
    </header>
  )
}
