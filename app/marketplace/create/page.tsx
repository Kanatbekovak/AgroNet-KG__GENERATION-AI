'use client'

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { QRCodeSVG } from 'qrcode.react'
import { Upload } from 'lucide-react'

export default function CreateProductPage() {
  const router = useRouter()
  const [showQR, setShowQR] = useState(false)
  const [productId, setProductId] = useState('')
  const [formData, setFormData] = useState({
    name: '',
    type: '',
    weight: '',
    price: '',
    location: '',
    description: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Generate product ID
    const id = `PROD-${Date.now()}`
    setProductId(id)
    
    // Save to localStorage
    const products = JSON.parse(localStorage.getItem('myProducts') || '[]')
    products.push({ ...formData, id, createdAt: new Date().toISOString() })
    localStorage.setItem('myProducts', JSON.stringify(products))
    
    setShowQR(true)
  }

  if (showQR) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 py-12">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-2xl">
            <Card>
              <CardHeader>
                <CardTitle>Товар успешно размещен!</CardTitle>
                <CardDescription>
                  Вот ваш QR-код для продажи
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex justify-center">
                  <div className="p-6 bg-white rounded-lg">
                    <QRCodeSVG
                      value={`https://agronet.kg/marketplace/${productId}`}
                      size={256}
                      level="H"
                    />
                  </div>
                </div>

                <div className="text-center">
                  <p className="text-sm text-muted-foreground mb-2">ID товара:</p>
                  <p className="font-mono font-bold text-lg">{productId}</p>
                </div>

                <div className="bg-muted p-4 rounded-lg">
                  <h3 className="font-semibold mb-2">Как это работает:</h3>
                  <ol className="space-y-1 text-sm text-muted-foreground">
                    <li>1. Покажите QR-код покупателю</li>
                    <li>2. Покупатель сканирует и подтверждает получение</li>
                    <li>3. Платеж автоматически переводится вам</li>
                    <li>4. Защита от мошенничества встроена</li>
                  </ol>
                </div>

                <div className="flex gap-4">
                  <Button className="flex-1" onClick={() => router.push('/marketplace')}>
                    К маркетплейсу
                  </Button>
                  <Button variant="outline" className="flex-1" onClick={() => window.print()}>
                    Печать QR
                  </Button>
                </div>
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
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-2xl">
          <Button variant="ghost" className="mb-6" onClick={() => router.back()}>
            ← Назад
          </Button>

          <Card>
            <CardHeader>
              <CardTitle>Разместить товар</CardTitle>
              <CardDescription>
                Заполните информацию о продукции для продажи
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Название товара *
                  </label>
                  <Input
                    placeholder="Например: Картофель свежий"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Тип продукции *
                  </label>
                  <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })} required>
                    <SelectTrigger>
                      <SelectValue placeholder="Выберите тип" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Овощи">Овощи</SelectItem>
                      <SelectItem value="Фрукты">Фрукты</SelectItem>
                      <SelectItem value="Зерновые">Зерновые</SelectItem>
                      <SelectItem value="Молочное">Молочное</SelectItem>
                      <SelectItem value="Мясо">Мясо</SelectItem>
                      <SelectItem value="Другое">Другое</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Объем/Вес *
                    </label>
                    <Input
                      placeholder="100 кг"
                      value={formData.weight}
                      onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Цена (сом) *
                    </label>
                    <Input
                      type="number"
                      placeholder="5000"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Локация *
                  </label>
                  <Select value={formData.location} onValueChange={(value) => setFormData({ ...formData, location: value })} required>
                    <SelectTrigger>
                      <SelectValue placeholder="Выберите регион" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Бишкек">Бишкек</SelectItem>
                      <SelectItem value="Чуй">Чуй</SelectItem>
                      <SelectItem value="Ош">Ош</SelectItem>
                      <SelectItem value="Иссык-Куль">Иссык-Куль</SelectItem>
                      <SelectItem value="Нарын">Нарын</SelectItem>
                      <SelectItem value="Джалал-Абад">Джалал-Абад</SelectItem>
                      <SelectItem value="Талас">Талас</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Описание
                  </label>
                  <Textarea
                    placeholder="Дополнительная информация о товаре..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={4}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Фотография товара
                  </label>
                  <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary transition-colors cursor-pointer">
                    <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">Нажмите для загрузки фото</p>
                  </div>
                </div>

                <Button type="submit" className="w-full" size="lg">
                  Разместить товар
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  )
}
