import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Scan, Bot, TrendingUp, ShoppingBag, GraduationCap, Users } from 'lucide-react'
import Link from 'next/link'

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      {/* Hero Section - Mailchimp style */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-background to-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">
              Революция в сельском хозяйстве с AI
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 text-pretty">
              Увеличивайте урожайность, получайте умные рекомендации, торгуйте напрямую с другими фермерами и учитесь новым методам — всё на одной платформе
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground text-lg px-8">
                Начать работу
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8">
                Посмотреть демо
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section - Mailchimp card style */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="border-2 hover:border-primary transition-colors">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Scan className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>Сканер болезней растений</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base mb-4">
                  Мгновенная диагностика заболеваний растений с помощью камеры или загрузки фото. Получайте точные рекомендации по лечению.
                </CardDescription>
                <Link href="/scanner">
                  <Button variant="link" className="p-0 text-primary">
                    Открыть сканер →
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary transition-colors">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Bot className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>AI Помощник фермера</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base mb-4">
                  Получайте ответы на вопросы о посеве, улучшении земли, увеличении продукции. Персональные советы 24/7.
                </CardDescription>
                <Link href="/assistant">
                  <Button variant="link" className="p-0 text-primary">
                    Задать вопрос →
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary transition-colors">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <TrendingUp className="w-6 h-6 text-primary" />
                </div>
                <CardTitle>Умные рекомендации</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base mb-4">
                  Персонализированные задачи на каждый день на основе погоды, почвы и истории ухода за растениями.
                </CardDescription>
                <Link href="/recommendations">
                  <Button variant="link" className="p-0 text-primary">
                    Посмотреть задачи →
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Secondary Features */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                <ShoppingBag className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-2">P2P Торговля</h3>
              <p className="text-muted-foreground">
                Продавайте и покупайте продукцию напрямую. Фильтры, защита от мошенников, QR-коды для безопасных сделок.
              </p>
              <Link href="/marketplace">
                <Button variant="outline" className="mt-4">
                  Открыть маркетплейс
                </Button>
              </Link>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                <GraduationCap className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Обучающая платформа</h3>
              <p className="text-muted-foreground">
                Видеоуроки, анимированные туториалы, практические руководства. Получайте монеты за обучение.
              </p>
              <Link href="/learning">
                <Button variant="outline" className="mt-4">
                  Начать обучение
                </Button>
              </Link>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Профиль фермера</h3>
              <p className="text-muted-foreground">
                Предлагайте услуги, показывайте достижения, получайте сертификаты и дипломы.
              </p>
              <Link href="/profile">
                <Button variant="outline" className="mt-4">
                  Создать профиль
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section - Mailchimp style */}
      <section className="py-16 md:py-24 bg-secondary text-secondary-foreground">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Почему выбирают AGRONET KG
            </h2>
            <p className="text-lg text-secondary-foreground/80">
              Платформа №1 для современного земледелия в Кыргызстане
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-bold text-accent mb-2">95%</div>
              <p className="text-lg">Точность диагностики</p>
              <p className="text-sm text-secondary-foreground/60 mt-1">по результатам AI сканирования</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-accent mb-2">10,000+</div>
              <p className="text-lg">Активных фермеров</p>
              <p className="text-sm text-secondary-foreground/60 mt-1">используют платформу каждый день</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-accent mb-2">+35%</div>
              <p className="text-lg">Рост урожайности</p>
              <p className="text-sm text-secondary-foreground/60 mt-1">в среднем у наших пользователей</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-primary to-primary/80 rounded-2xl p-8 md:p-12 text-center text-primary-foreground">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">
              Готовы к умному земледелию?
            </h2>
            <p className="text-lg md:text-xl mb-8 text-primary-foreground/90 max-w-2xl mx-auto text-pretty">
              Присоединяйтесь к тысячам фермеров, которые уже используют AI для повышения урожайности
            </p>
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground text-lg px-8">
              Начать бесплатно
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
