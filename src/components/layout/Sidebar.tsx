'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'
import {
  Phone,
  LayoutDashboard,
  List,
  Upload,
  Radio,
  Sun,
  Moon,
  Headphones,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const navLinks = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard, description: 'Overview & stats' },
  { href: '/live', label: 'Live Call', icon: Radio, description: 'Real-time transcription' },
  { href: '/calls', label: 'Call History', icon: List, description: 'Browse all calls' },
  { href: '/upload', label: 'Upload', icon: Upload, description: 'Process audio & docs' },
]

function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  if (!mounted) return <div className="h-9 w-full" />

  return (
    <button
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-all"
      aria-label="Toggle theme"
    >
      {theme === 'dark' ? (
        <>
          <Sun className="h-4 w-4 shrink-0" />
          <span>Light mode</span>
        </>
      ) : (
        <>
          <Moon className="h-4 w-4 shrink-0" />
          <span>Dark mode</span>
        </>
      )}
    </button>
  )
}

export function Sidebar() {
  const pathname = usePathname()

  return (
    <>
      {/* ── Desktop sidebar ─────────────────────────────────── */}
      <aside className="hidden md:flex flex-col w-[220px] shrink-0 h-screen sticky top-0 bg-sidebar border-r border-border/60">
        {/* Logo */}
        <div className="px-4 py-4 border-b border-border/50">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary glow-primary shrink-0">
              <Phone className="h-4 w-4 text-primary-foreground" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-bold text-[13px] text-foreground">Sahaayak</span>
              <span className="font-bold text-[13px] text-primary">VoiceOps</span>
            </div>
          </Link>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-3 space-y-0.5 overflow-y-auto">
          <p className="text-[10px] font-semibold text-muted-foreground/60 uppercase tracking-widest px-3 pt-1 pb-2">
            Menu
          </p>
          {navLinks.map(({ href, label, icon: Icon, description }) => {
            const active = pathname === href
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  'group flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150',
                  active
                    ? 'bg-primary/12 text-primary'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                )}
              >
                <Icon
                  className={cn(
                    'h-4 w-4 shrink-0 transition-colors',
                    active ? 'text-primary' : 'text-muted-foreground group-hover:text-foreground'
                  )}
                />
                <span>{label}</span>
                {active && (
                  <span className="ml-auto h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                )}
              </Link>
            )
          })}
        </nav>

        {/* Bottom */}
        <div className="px-3 py-3 border-t border-border/50 space-y-1">
          <ThemeToggle />
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-muted/30 text-xs text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
            <span className="font-mono">backend :8000</span>
          </div>
        </div>
      </aside>

      {/* ── Mobile top bar ───────────────────────────────────── */}
      <div className="md:hidden fixed top-0 inset-x-0 z-50 h-12 bg-background/90 backdrop-blur-md border-b border-border/60 flex items-center px-4 gap-3">
        <Link href="/" className="flex items-center gap-2 mr-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-md bg-primary">
            <Headphones className="h-3 w-3 text-primary-foreground" />
          </div>
          <span className="font-bold text-sm text-primary">VoiceOps</span>
        </Link>
        <nav className="flex items-center gap-0.5 flex-1 overflow-x-auto">
          {navLinks.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap transition-all',
                pathname === href
                  ? 'bg-primary/15 text-primary'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              <Icon className="h-3 w-3 shrink-0" />
              {label}
            </Link>
          ))}
        </nav>
      </div>

    </>
  )
}
