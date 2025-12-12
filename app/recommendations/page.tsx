'use client'

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Droplets, MapPin, Home, Calculator } from 'lucide-react'
import { useState, useEffect } from 'react'
import { WeatherWidget } from '@/components/weather-widget'
import { DailyTasks } from '@/components/daily-tasks'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

// --- График роста ---
const sampleData = [
  { time: '06:00', water: 20, light: 200, temp: 18 },
  { time: '09:00', water: 25, light: 400, temp: 22 },
  { time: '12:00', water: 30, light: 600, temp: 26 },
  { time: '15:00', water: 28, light: 550, temp: 27 },
  { time: '18:00', water: 22, light: 300, temp: 23 },
  { time: '21:00', water: 18, light: 100, temp: 20 },
]

function GrowthChart() {
  return (
    <div className="bg-white rounded-lg shadow p-4">
      <h2 className="text-lg font-bold mb-4">Динамика воды, света и температуры</h2>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={sampleData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="time" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="water" stroke="#3b82f6" name="Вода (л)" />
          <Line type="monotone" dataKey="light" stroke="#f59e0b" name="Свет (лк)" />
          <Line type="monotone" dataKey="temp" stroke="#ef4444" name="Температура (°C)" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

// --- Основной компонент страницы ---
export default function RecommendationsPage() {
  const [location, setLocation] = useState<'field' | 'greenhouse' | null>(null)
  const [greenhouseTemp, setGreenhouseTemp] = useState('')
  const [yesterdayActivities, setYesterdayActivities] = useState('')
  const [showRecommendations, setShowRecommendations] = useState(false)

  // Калькуляторы
  const [area, setArea] = useState('')
  const [waterNeed, setWaterNeed] = useState<number | null>(null)
  const [materialLength, setMaterialLength] = useState('')
  const [materialPrice, setMaterialPrice] = useState('')
  const [materialCost, setMaterialCost] = useState<number | null>(null)

  useEffect(() => {
    const savedLoc = localStorage.getItem('farmLocation')
    if (savedLoc) {
      setLocation('field')
      setShowRecommendations(true)
    }
  }, [])

  const handleLocationSelect = (type: 'field' | 'greenhouse') => {
    setLocation(type)
    if (type === 'field') requestGeolocation()
  }

  const requestGeolocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        pos => {
          localStorage.setItem('farmLocation', JSON.stringify({ lat: pos.coords.latitude, lon: pos.coords.longitude }))
          setShowRecommendations(true)
        },
        () => {
          alert('Не удалось получить геолокацию. Используем примерные данные.')
          localStorage.setItem('farmLocation', JSON.stringify({ lat: 42.8746, lon: 74.5698 }))
          setShowRecommendations(true)
        }
      )
    }
  }

  const handleGreenhouseSubmit = () => {
    if (greenhouseTemp) {
      localStorage.setItem('greenhouseData', JSON.stringify({ temperature: greenhouseTemp, activities: yesterdayActivities }))
      setShowRecommendations(true)
    }
  }

  const calculateWater = () => {
    if (!area) return
    const result = Number(area) * 4
    setWaterNeed(result)
  }

  const calculateMaterials = () => {
    if (!materialLength || !materialPrice) return
    const cost = Number(materialLength) * Number(materialPrice)
    setMaterialCost(cost)
  }

  // --- UI: выбор локации ---
  if (!location) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 py-12">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold mb-4">Умные рекомендации</h1>
              <p className="text-lg text-muted-foreground">Персонализированные задачи и калькуляторы</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="cursor-pointer hover:border-primary transition-all hover:scale-105">
                <CardHeader>
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <MapPin className="w-8 h-8 text-primary" />
                  </div>
                  <CardTitle className="text-center">Открытое поле</CardTitle>
                  <CardDescription className="text-center">Используем геолокацию</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full" size="lg" onClick={() => handleLocationSelect('field')}>Выбрать</Button>
                </CardContent>
              </Card>

              <Card className="cursor-pointer hover:border-primary transition-all hover:scale-105">
                <CardHeader>
                  <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                    <Home className="w-8 h-8 text-accent" />
                  </div>
                  <CardTitle className="text-center">Теплица</CardTitle>
                  <CardDescription className="text-center">Введите данные</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full" size="lg" variant="outline" onClick={() => handleLocationSelect('greenhouse')}>Выбрать</Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  // --- GREENHOUSE FORM ---
  if (location === 'greenhouse' && !showRecommendations) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 py-12">
          <div className="container mx-auto px-4 max-w-2xl">
            <Button variant="ghost" className="mb-6" onClick={() => setLocation(null)}>← Назад</Button>

            <Card>
              <CardHeader>
                <CardTitle>Условия теплицы</CardTitle>
                <CardDescription>Введите данные</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Температура (°C)</label>
                  <Input type="number" value={greenhouseTemp} onChange={e => setGreenhouseTemp(e.target.value)} />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Вчерашние работы</label>
                  <Input value={yesterdayActivities} onChange={e => setYesterdayActivities(e.target.value)} />
                </div>

                <Button className="w-full" size="lg" onClick={handleGreenhouseSubmit}>Получить рекомендации</Button>
              </CardContent>
            </Card>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  // --- MAIN PAGE WITH CALCULATORS & CHART ---
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 py-12">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-4xl font-bold mb-2">Рекомендации и калькуляторы</h1>
            </div>
            <Button variant="outline" onClick={() => { setLocation(null); setShowRecommendations(false) }}>Изменить</Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <WeatherWidget locationType={location} />
            <GrowthChart />
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><Droplets className="w-5 h-5 text-primary" />Калькулятор полива</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Input placeholder="Площадь участка (м²)" value={area} onChange={e => setArea(e.target.value)} />
                <Button className="w-full" onClick={calculateWater}>Рассчитать воду</Button>
                {waterNeed !== null && (
                  <p className="text-lg font-medium">Нужно примерно: <b>{waterNeed} л</b></p>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><Calculator className="w-5 h-5 text-accent" />Расчет материалов</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Input placeholder="Длина (м)" value={materialLength} onChange={e => setMaterialLength(e.target.value)} />
                <Input placeholder="Цена за метр (сом)" value={materialPrice} onChange={e => setMaterialPrice(e.target.value)} />
                <Button className="w-full" onClick={calculateMaterials}>Рассчитать стоимость</Button>
                {materialCost !== null && (
                  <p className="text-lg font-medium">Итого: <b>{materialCost} сом</b></p>
                )}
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
