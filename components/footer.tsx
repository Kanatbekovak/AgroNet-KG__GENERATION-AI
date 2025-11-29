import Link from 'next/link'

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground mt-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary text-primary-foreground font-bold">
                A
              </div>
              <span className="font-bold text-lg">AGRONET KG</span>
            </div>
            <p className="text-sm text-secondary-foreground/80">
              Современная платформа для умного земледелия
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Продукты</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/scanner" className="hover:text-accent transition-colors">Сканер растений</Link></li>
              <li><Link href="/assistant" className="hover:text-accent transition-colors">AI Помощник</Link></li>
              <li><Link href="/recommendations" className="hover:text-accent transition-colors">Рекомендации</Link></li>
              <li><Link href="/marketplace" className="hover:text-accent transition-colors">Торговля</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Ресурсы</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/learning" className="hover:text-accent transition-colors">Обучение</Link></li>
              <li><Link href="/guides" className="hover:text-accent transition-colors">Руководства</Link></li>
              <li><Link href="/community" className="hover:text-accent transition-colors">Сообщество</Link></li>
              <li><Link href="/blog" className="hover:text-accent transition-colors">Блог</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Компания</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-accent transition-colors">О нас</Link></li>
              <li><Link href="/contact" className="hover:text-accent transition-colors">Контакты</Link></li>
              <li><Link href="/careers" className="hover:text-accent transition-colors">Карьера</Link></li>
              <li><Link href="/support" className="hover:text-accent transition-colors">Поддержка</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-secondary-foreground/20 mt-8 pt-8 text-sm text-center text-secondary-foreground/60">
          <p>&copy; 2025 AGRONET KG. Все права защищены.</p>
        </div>
      </div>
    </footer>
  )
}
