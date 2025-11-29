'use client'

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { MapPin, Phone, MessageCircle, ShieldCheck, User } from 'lucide-react'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'

export default function ProductPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const [showPayment, setShowPayment] = useState(false)
  
  // Mock product data
  const product = {
    id: params.id,
    name: 'Картофель свежий',
    type: 'Овощи',
    weight: '100 кг',
    price: 4500,
    pricePerKg: 45,
    location: 'Бишкек',
    seller: 'Азамат Турсунов',
    sellerRating: 4.8,
    sellerDeals: 24,
    image: '/fresh-potatoes.jpg',
    description: 'Свежий картофель урожая 2025 года. Сорт "Гала". Выращен на экологически чистом участке без пестицидов. Крупные клубни, отличного качества.',
    verified: true,
    phone: '+996 555 123 456'
  }

  const handlePurchase = () => {
    setShowPayment(true)
  }

  const handleConfirmPayment = () => {
    alert('Платеж обработан! Свяжитесь с продавцом для получения товара.')
    router.push('/marketplace')
  }

  if (showPayment) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 py-12">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-2xl">
            <Button variant="ghost" className="mb-6" onClick={() => setShowPayment(false)}>
              ← Назад к товару
            </Button>

            <Card>
              <CardHeader>
                <CardTitle>Оформление заказа</CardTitle>
                <CardDescription>
                  Безопасная сделка с защитой от мошенничества
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="bg-muted p-4 rounded-lg space-y-2">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Товар:</span>
                    <span className="font-medium">{product.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Объем:</span>
                    <span className="font-medium">{product.weight}</span>
                  </div>
                  <div className="flex justify-between text-lg">
                    <span className="font-semibold">Итого:</span>
                    <span className="font-bold text-primary">{product.price} сом</span>
                  </div>
                </div>

                <div className="bg-primary/10 p-4 rounded-lg border border-primary">
                  <div className="flex gap-2 mb-2">
                    <ShieldCheck className="w-5 h-5 text-primary" />
                    <h3 className="font-semibold">Защита покупателя</h3>
                  </div>
                  <ul className="space-y-1 text-sm text-muted-foreground ml-7">
                    <li>• Деньги держатся на платформе до получения товара</li>
                    <li>• Подтвердите получение QR-кодом продавца</li>
                    <li>• Возврат средств если товар не соответствует</li>
                    <li>• Поддержка 24/7 при возникновении проблем</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-semibold mb-3">Контакты продавца</h3>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-muted-foreground" />
                      <span>{product.seller}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-muted-foreground" />
                      <span>{product.phone}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-muted-foreground" />
                      <span>{product.location}</span>
                    </div>
                  </div>
                </div>

                <Button className="w-full" size="lg" onClick={handleConfirmPayment}>
                  Подтвердить оплату {product.price} сом
                </Button>
              </CardContent>
            </Card>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <Button variant="ghost" className="mb-6" onClick={() => router.back()}>
            ← Назад к маркетплейсу
          </Button>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Image */}
            <div>
              <Card className="overflow-hidden">
                <div className="relative aspect-square">
                  <Image
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    fill
                    className="object-cover"
                  />
                  {product.verified && (
                    <Badge className="absolute top-4 right-4 bg-primary">
                      <ShieldCheck className="w-3 h-3 mr-1" />
                      Проверено
                    </Badge>
                  )}
                </div>
              </Card>
            </div>

            {/* Details */}
            <div className="space-y-6">
              <div>
                <div className="flex items-start justify-between mb-2">
                  <h1 className="text-3xl font-bold">{product.name}</h1>
                  <Badge variant="outline" className="text-base">
                    {product.type}
                  </Badge>
                </div>
                <p className="text-muted-foreground">{product.description}</p>
              </div>

              <div className="bg-muted p-6 rounded-lg">
                <div className="text-4xl font-bold text-primary mb-2">
                  {product.price} сом
                </div>
                <p className="text-sm text-muted-foreground">
                  {product.pricePerKg} сом за кг • {product.weight} в наличии
                </p>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Продавец</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <User className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <p className="font-semibold">{product.seller}</p>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <span>⭐ {product.sellerRating}</span>
                          <span>•</span>
                          <span>{product.sellerDeals} сделок</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin className="w-4 h-4 text-muted-foreground" />
                      <span>{product.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Phone className="w-4 h-4 text-muted-foreground" />
                      <span>{product.phone}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="flex gap-4">
                <Button className="flex-1" size="lg" onClick={handlePurchase}>
                  Купить сейчас
                </Button>
                <Button variant="outline" size="lg">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Написать
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
