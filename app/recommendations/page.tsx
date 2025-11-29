'use client'

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Cloud, Droplets, Wind, Sun, MapPin, Home, CheckCircle2, Clock } from 'lucide-react'
import { useState, useEffect } from 'react'
import { WeatherWidget } from '@/components/weather-widget'
import { DailyTasks } from '@/components/daily-tasks'

export default function RecommendationsPage() {
  const [location, setLocation] = useState<'field' | 'greenhouse' | null>(null)
  const [greenhouseTemp, setGreenhouseTemp] = useState('')
  const [yesterdayActivities, setYesterdayActivities] = useState('')
  const [showRecommendations, setShowRecommendations] = useState(false)

  useEffect(() => {
    // Check if user has geolocation permission
    const savedLocation = localStorage.getItem('farmLocation')
    if (savedLocation) {
      setLocation('field')
      setShowRecommendations(true)
    }
  }, [])

  const handleLocationSelect = (type: 'field' | 'greenhouse') => {
    setLocation(type)
    if (type === 'field') {
      requestGeolocation()
    }
  }

  const requestGeolocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          localStorage.setItem('farmLocation', JSON.stringify({
            lat: position.coords.latitude,
            lon: position.coords.longitude
          }))
          setShowRecommendations(true)
        },
        () => {
          // Fallback to manual input
          alert('Не удалось получить геолокацию. Используем примерные данные.')
          localStorage.setItem('farmLocation', JSON.stringify({ lat: 42.8746, lon: 74.5698 }))
          setShowRecommendations(true)
        }
      )
    }
  }

  const handleGreenhouseSubmit = () => {
    if (greenhouseTemp) {
      localStorage.setItem('greenhouseData', JSON.stringify({
        temperature: greenhouseTemp,
        activities: yesterdayActivities
      }))
      setShowRecommendations(true)
    }
  }

  if (!location) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 py-12">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold mb-4">Умные рекомендации</h1>
              <p className="text-lg text-muted-foreground">
                Персонализированные задачи на основе погоды и условий вашего хозяйства
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="cursor-pointer hover:border-primary transition-all hover:scale-105">
                <CardHeader>
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <MapPin className="w-8 h-8 text-primary" />
                  </div>
                  <CardTitle className="text-center">Открытое поле</CardTitle>
                  <CardDescription className="text-center">
                    Используем вашу геолокацию для получения актуальной погоды
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button 
                    className="w-full" 
                    size="lg"
                    onClick={() => handleLocationSelect('field')}
                  >
                    Выбрать открытое поле
                  </Button>
                </CardContent>
              </Card>

              <Card className="cursor-pointer hover:border-primary transition-all hover:scale-105">
                <CardHeader>
                  <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                    <Home className="w-8 h-8 text-accent" />
                  </div>
                  <CardTitle className="text-center">Теплица</CardTitle>
                  <CardDescription className="text-center">
                    Введите температуру и вчерашние работы для точных рекомендаций
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button 
                    className="w-full" 
                    size="lg"
                    variant="outline"
                    onClick={() => handleLocationSelect('greenhouse')}
                  >
                    Выбрать теплицу
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  if (location === 'greenhouse' && !showRecommendations) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 py-12">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-2xl">
            <Button variant="ghost" className="mb-6" onClick={() => setLocation(null)}>
              ← Назад
            </Button>

            <Card>
              <CardHeader>
                <CardTitle>Условия теплицы</CardTitle>
                <CardDescription>
                  Введите данные для персонализированных рекомендаций
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Текущая температура в теплице (°C)
                  </label>
                  <Input
                    type="number"
                    placeholder="Например: 22"
                    value={greenhouseTemp}
                    onChange={(e) => setGreenhouseTemp(e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Что делали вчера? (необязательно)
                  </label>
                  <Input
                    placeholder="Например: полив, подкормка томатов"
                    value={yesterdayActivities}
                    onChange={(e) => setYesterdayActivities(e.target.value)}
                  />
                </div>

                <Button 
                  className="w-full" 
                  size="lg"
                  onClick={handleGreenhouseSubmit}
                  disabled={!greenhouseTemp}
                >
                  Получить рекомендации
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
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-4xl font-bold mb-2">Рекомендации на сегодня</h1>
              <p className="text-muted-foreground">
                {location === 'field' ? 'Открытое поле' : 'Теплица'}
              </p>
            </div>
            <Button variant="outline" onClick={() => {
              setLocation(null)
              setShowRecommendations(false)
            }}>
              Изменить условия
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <WeatherWidget locationType={location} />
            
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Droplets className="w-5 h-5 text-primary" />
                  Влажность почвы
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold mb-2">68%</div>
                <p className="text-sm text-muted-foreground mb-4">Оптимальный уровень</p>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full" style={{ width: '68%' }} />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sun className="w-5 h-5 text-accent" />
                  Световой день
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold mb-2">14 ч 23 мин</div>
                <p className="text-sm text-muted-foreground">
                  Восход: 06:12 • Закат: 20:35
                </p>
              </CardContent>
            </Card>
          </div>

          <DailyTasks locationType={location} />
        </div>
      </main>
      <Footer />
    </div>
  )
}
