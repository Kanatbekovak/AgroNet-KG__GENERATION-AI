'use client'

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Plus, Search, Filter, MapPin } from 'lucide-react'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'

interface Product {
  id: string
  name: string
  type: string
  weight: string
  price: number
  location: string
  seller: string
  image: string
  verified: boolean
}

const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Картофель свежий',
    type: 'Овощи',
    weight: '100 кг',
    price: 4500,
    location: 'Бишкек',
    seller: 'Азамат Турсунов',
    image: '/pile-of-potatoes.png',
    verified: true
  },
  {
    id: '2',
    name: 'Морковь органическая',
    type: 'Овощи',
    weight: '50 кг',
    price: 3000,
    location: 'Чуй',
    seller: 'Гульнара Исаева',
    image: '/bunch-of-carrots.png',
    verified: true
  },
  {
    id: '3',
    name: 'Капуста белокочанная',
    type: 'Овощи',
    weight: '80 кг',
    price: 3200,
    location: 'Токмок',
    seller: 'Нурлан Асанов',
    image: '/fresh-cabbage.png',
    verified: false
  },
  {
    id: '4',
    name: 'Пшеница озимая',
    type: 'Зерновые',
    weight: '500 кг',
    price: 15000,
    location: 'Ош',
    seller: 'Бакыт Жумабаев',
    image: '/golden-wheat-field.png',
    verified: true
  },
  {
    id: '5',
    name: 'Яблоки Голден',
    type: 'Фрукты',
    weight: '200 кг',
    price: 12000,
    location: 'Иссык-Куль',
    seller: 'Канат Бекмурзаев',
    image: '/ripe-apples.png',
    verified: true
  },
  {
    id: '6',
    name: 'Молоко коровье',
    type: 'Молочное',
    weight: '100 л',
    price: 7000,
    location: 'Нарын',
    seller: 'Айнура Токтогулова',
    image: '/glass-of-milk.png',
    verified: false
  }
]

export default function MarketplacePage() {
  const [products, setProducts] = useState<Product[]>(mockProducts)
  const [searchQuery, setSearchQuery] = useState('')
  const [typeFilter, setTypeFilter] = useState('all')
  const [locationFilter, setLocationFilter] = useState('all')
  const [priceSort, setPriceSort] = useState('none')

  useEffect(() => {
    let filtered = [...mockProducts]

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.seller.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    // Type filter
    if (typeFilter !== 'all') {
      filtered = filtered.filter(p => p.type === typeFilter)
    }

    // Location filter
    if (locationFilter !== 'all') {
      filtered = filtered.filter(p => p.location === locationFilter)
    }

    // Price sort
    if (priceSort === 'asc') {
      filtered.sort((a, b) => a.price - b.price)
    } else if (priceSort === 'desc') {
      filtered.sort((a, b) => b.price - a.price)
    }

    setProducts(filtered)
  }, [searchQuery, typeFilter, locationFilter, priceSort])

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-4xl font-bold mb-2">Маркетплейс</h1>
              <p className="text-muted-foreground">
                P2P торговля сельхозпродукцией между фермерами
              </p>
            </div>
            <Link href="/marketplace/create">
              <Button size="lg">
                <Plus className="w-4 h-4 mr-2" />
                Разместить товар
              </Button>
            </Link>
          </div>

          {/* Filters */}
          <Card className="mb-8">
            <CardContent className="pt-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    placeholder="Поиск товаров..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>

                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Тип продукции" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Все типы</SelectItem>
                    <SelectItem value="Овощи">Овощи</SelectItem>
                    <SelectItem value="Фрукты">Фрукты</SelectItem>
                    <SelectItem value="Зерновые">Зерновые</SelectItem>
                    <SelectItem value="Молочное">Молочное</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={locationFilter} onValueChange={setLocationFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="Локация" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Все регионы</SelectItem>
                    <SelectItem value="Бишкек">Бишкек</SelectItem>
                    <SelectItem value="Чуй">Чуй</SelectItem>
                    <SelectItem value="Ош">Ош</SelectItem>
                    <SelectItem value="Иссык-Куль">Иссык-Куль</SelectItem>
                    <SelectItem value="Нарын">Нарын</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={priceSort} onValueChange={setPriceSort}>
                  <SelectTrigger>
                    <SelectValue placeholder="Сортировка" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">По умолчанию</SelectItem>
                    <SelectItem value="asc">Цена: низкая → высокая</SelectItem>
                    <SelectItem value="desc">Цена: высокая → низкая</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <Link key={product.id} href={`/marketplace/${product.id}`}>
                <Card className="hover:border-primary transition-all hover:scale-105 cursor-pointer h-full">
                  <CardHeader className="p-0">
                    <div className="relative aspect-square">
                      <Image
                        src={product.image || "/placeholder.svg"}
                        alt={product.name}
                        fill
                        className="object-cover rounded-t-lg"
                      />
                      {product.verified && (
                        <Badge className="absolute top-2 right-2 bg-primary">
                          Проверено
                        </Badge>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <CardTitle className="text-lg">{product.name}</CardTitle>
                      <Badge variant="outline">{product.type}</Badge>
                    </div>
                    
                    <p className="text-2xl font-bold text-primary mb-3">
                      {product.price} сом
                    </p>

                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Объем:</span>
                        <span className="font-medium">{product.weight}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-muted-foreground flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {product.location}
                        </span>
                        <span className="font-medium">{product.seller}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>

          {products.length === 0 && (
            <Card>
              <CardContent className="py-12 text-center">
                <p className="text-lg text-muted-foreground">
                  Товары не найдены. Попробуйте изменить фильтры.
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
