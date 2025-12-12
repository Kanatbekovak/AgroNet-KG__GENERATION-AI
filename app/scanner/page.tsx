'use client'

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Camera, Upload, History, AlertCircle, CheckCircle2, AlertTriangle, RefreshCw } from 'lucide-react'
import { useState } from 'react'
import { ScanHistory } from '@/components/scan-history'
import Image from 'next/image'

type Disease = {
  name: string
  confidence: number
  description: string
  treatment: string[]
  severity: 'low' | 'medium' | 'high'
}

interface ScanResultProps {
  result: Disease
  image: string | null
  onNewScan: () => void
}

function ScanResult({ result, image, onNewScan }: ScanResultProps) {
  const getSeverityIcon = () => {
    switch (result.severity) {
      case 'high': return <AlertCircle className="w-5 h-5" />
      case 'medium': return <AlertTriangle className="w-5 h-5" />
      case 'low': return <CheckCircle2 className="w-5 h-5" />
    }
  }

  const getSeverityColor = () => {
    switch (result.severity) {
      case 'high': return 'bg-destructive text-destructive-foreground'
      case 'medium': return 'bg-accent text-accent-foreground'
      case 'low': return 'bg-primary text-primary-foreground'
    }
  }

  const getSeverityText = () => {
    switch (result.severity) {
      case 'high': return 'Высокая опасность'
      case 'medium': return 'Средняя опасность'
      case 'low': return 'Низкая опасность'
    }
  }

  return (
    <div className="space-y-6 mb-8">
      <Card className="border-2 border-primary">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <CardTitle className="text-2xl mb-2">{result.name}</CardTitle>
              <p className="text-muted-foreground">{result.description}</p>
            </div>
            <Badge className={getSeverityColor()}>
              {getSeverityIcon()}<span className="ml-1">{getSeverityText()}</span>
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {image && (
              <div className="relative aspect-square rounded-lg overflow-hidden bg-muted">
                <Image src={image} alt="Scanned plant" fill className="object-cover" />
              </div>
            )}
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium">Уверенность:</span>
                  <span className="text-lg font-bold text-primary">{result.confidence}%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-3">
                  <div className="bg-primary h-3 rounded-full transition-all duration-500" style={{ width: `${result.confidence}%` }} />
                </div>
              </div>
              <div>
                <h3 className="font-semibold mb-3 text-lg">Рекомендации по лечению:</h3>
                <ol className="space-y-2">
                  {result.treatment.map((step, index) => (
                    <li key={index} className="flex gap-2">
                      <span className="font-semibold text-primary">{index + 1}.</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
          <div className="mt-6 flex gap-4">
            <Button onClick={onNewScan} className="flex-1">
              <RefreshCw className="w-4 h-4 mr-2" />
              Новое сканирование
            </Button>
            <Button variant="outline" className="flex-1">Сохранить отчет</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default function ScannerPage() {
  const [isScanning, setIsScanning] = useState(false)
  const [scanResult, setScanResult] = useState<Disease | null>(null)
  const [showHistory, setShowHistory] = useState(false)
  const [scannedImage, setScannedImage] = useState<string | null>(null)

  const handleCameraAccess = async () => {
    setIsScanning(true)
    setTimeout(() => {
      const mockResult = generateMockResult()
      setScanResult(mockResult)
      setScannedImage('/diseased-plant-leaf.jpg')
      setIsScanning(false)
      saveToHistory(mockResult)
    }, 2000)
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setIsScanning(true)
      const reader = new FileReader()
      reader.onload = (event) => {
        setScannedImage(event.target?.result as string)
        setTimeout(() => {
          const mockResult = generateMockResult()
          setScanResult(mockResult)
          setIsScanning(false)
          saveToHistory(mockResult)
        }, 2000)
      }
      reader.readAsDataURL(file)
    }
  }

  const generateMockResult = (): Disease => {
    const diseases: Disease[] = [
      {
        name: 'Фитофтороз',
        confidence: 92,
        description: 'Грибковое заболевание, поражающее листья и плоды',
        treatment: ['Удалите пораженные листья','Обработайте бордоской жидкостью (1%)','Улучшите вентиляцию','Избегайте полива по листьям'],
        severity: 'high'
      },
      {
        name: 'Мучнистая роса',
        confidence: 78,
        description: 'Белый налет на листьях, вызванный грибком',
        treatment: ['Опрыскайте раствором соды','Удалите сильно пораженные части','Обработайте фунгицидом Топаз','Повторите через 7-10 дней'],
        severity: 'medium'
      },
      {
        name: 'Недостаток азота',
        confidence: 65,
        description: 'Пожелтение листьев из-за нехватки питательных веществ',
        treatment: ['Внесите азотные удобрения','Добавьте компост','Мульчируйте органикой','Проверьте pH почвы'],
        severity: 'low'
      }
    ]
    return diseases[Math.floor(Math.random() * diseases.length)]
  }

  const saveToHistory = (result: Disease) => {
    const history = JSON.parse(localStorage.getItem('scanHistory') || '[]')
    history.unshift({ ...result, date: new Date().toISOString(), image: scannedImage })
    localStorage.setItem('scanHistory', JSON.stringify(history.slice(0, 20)))
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-4">Сканер болезней растений</h1>
            <p className="text-lg text-muted-foreground">
              Загрузите фото или используйте камеру для мгновенной диагностики
            </p>
          </div>

          {!scanResult && (
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>Как это работает?</CardTitle>
                <CardDescription>AI анализирует изображение растения и определяет болезни</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Button size="lg" className="h-32 flex flex-col gap-2" onClick={handleCameraAccess} disabled={isScanning}>
                    <Camera className="w-8 h-8" />
                    Открыть камеру
                  </Button>
                  <label className="cursor-pointer">
                    <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} disabled={isScanning} />
                    <div className="h-32 flex flex-col gap-2 items-center justify-center border-2 border-dashed border-primary rounded-lg hover:bg-primary/5 transition-colors">
                      <Upload className="w-8 h-8 text-primary" />
                      Загрузить фото
                    </div>
                  </label>
                </div>
              </CardContent>
            </Card>
          )}

          {isScanning && (
            <Card className="mb-8">
              <CardContent className="pt-6">
                <div className="text-center py-12">
                  <div className="animate-spin w-16 h-16 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
                  <p className="text-lg font-medium">Анализируем изображение...</p>
                  <p className="text-sm text-muted-foreground mt-2">Это займет несколько секунд</p>
                </div>
              </CardContent>
            </Card>
          )}

          {scanResult && <ScanResult result={scanResult} image={scannedImage} onNewScan={() => { setScanResult(null); setScannedImage(null) }} />}

          {/* --- История сканирований --- */}
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold">История сканирований</h2>
            <Button variant="outline" onClick={() => setShowHistory(!showHistory)}>
              <History className="w-4 h-4 mr-2" />
              {showHistory ? 'Скрыть' : 'Показать'}
            </Button>
          </div>
          {showHistory && <ScanHistory />}

          {/* === ПРОФЕССИОНАЛЬНЫЙ ТЕСТ ПО СИМПТОМАМ (B) === */}
          <Card className="mt-12 mb-6">
            <CardHeader>
              <CardTitle>Профессиональный тест по симптомам</CardTitle>
              <CardDescription>Ответьте на вопросы, система подберёт вероятное заболевание</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-4">
                <select className="border p-3 rounded-lg">
                  <option>Выберите тип симптома</option>
                  <option>Пятна на листьях</option>
                  <option>Белый налёт</option>
                  <option>Желтизна</option>
                  <option>Увядание</option>
                  <option>Повреждения вредителями</option>
                </select>
                <select className="border p-3 rounded-lg">
                  <option>Где расположен симптом?</option>
                  <option>Верхние листья</option>
                  <option>Нижние листья</option>
                  <option>Стебель</option>
                  <option>Корни</option>
                </select>
                <Button className="w-full">Анализировать симптомы</Button>
              </div>
            </CardContent>
          </Card>

          {/* === СПРАВОЧНИК БОЛЕЗНЕЙ (ПЛИТКИ, A) === */}
          <h2 className="text-2xl font-bold mt-10 mb-4">Справочник болезней растений</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
            {[
              { name: "Фитофтороз", color: "bg-red-100" },
              { name: "Мучнистая роса", color: "bg-purple-100" },
              { name: "Недостаток азота", color: "bg-yellow-100" },
              { name: "Хлороз", color: "bg-green-100" },
              { name: "Паутинный клещ", color: "bg-orange-100" },
              { name: "Корневая гниль", color: "bg-blue-100" }
            ].map((disease, i) => (
              <div key={i} className={`p-4 rounded-xl ${disease.color}`}>
                <h3 className="font-bold text-lg">{disease.name}</h3>
                <p className="text-sm text-muted-foreground">Подробнее →</p>
              </div>
            ))}
          </div>

        </div>
      </main>

      <Footer />
    </div>
  )
}
