'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Menu } from 'lucide-react'

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary text-primary-foreground font-bold text-xl">
                A
              </div>
              <span className="font-bold text-xl">AGRONET KG</span>
            </Link>
            
            <nav className="hidden md:flex items-center gap-6">
              <Link href="/scanner" className="text-sm font-medium hover:text-primary transition-colors">
                Сканер
              </Link>
              <Link href="/assistant" className="text-sm font-medium hover:text-primary transition-colors">
                Помощник
              </Link>
              <Link href="/recommendations" className="text-sm font-medium hover:text-primary transition-colors">
                Рекомендации
              </Link>
              <Link href="/marketplace" className="text-sm font-medium hover:text-primary transition-colors">
                Маркетплейс
              </Link>
              <Link href="/learning" className="text-sm font-medium hover:text-primary transition-colors">
                Обучение
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <Button variant="ghost" className="hidden md:inline-flex">
              Войти
            </Button>
            <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
              Начать работу
            </Button>
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
