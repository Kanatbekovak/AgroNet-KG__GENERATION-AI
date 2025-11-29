'use client'

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Camera, Upload, History, AlertCircle } from 'lucide-react'
import { useState } from 'react'
import { ScanHistory } from '@/components/scan-history'
import { ScanResult } from '@/components/scan-result'

export default function ScannerPage() {
  const [isScanning, setIsScanning] = useState(false)
  const [scanResult, setScanResult] = useState<any>(null)
  const [showHistory, setShowHistory] = useState(false)
  const [scannedImage, setScannedImage] = useState<string | null>(null)

  const handleCameraAccess = async () => {
    setIsScanning(true)
    // Simulate camera access and scanning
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

  const generateMockResult = () => {
    const diseases = [
      {
        name: 'Фитофтороз',
        confidence: 92,
        description: 'Грибковое заболевание, поражающее листья и плоды',
        treatment: [
          'Удалите пораженные листья',
          'Обработайте бордоской жидкостью (1%)',
          'Улучшите вентиляцию между растениями',
          'Избегайте полива по листьям'
        ],
        severity: 'high'
      },
      {
        name: 'Мучнистая роса',
        confidence: 78,
        description: 'Белый налет на листьях, вызванный грибком',
        treatment: [
          'Опрыскайте раствором соды (5г на 1л воды)',
          'Удалите сильно пораженные части',
          'Обработайте фунгицидом Топаз',
          'Повторите обработку через 7-10 дней'
        ],
        severity: 'medium'
      },
      {
        name: 'Недостаток азота',
        confidence: 65,
        description: 'Пожелтение листьев из-за нехватки питательных веществ',
        treatment: [
          'Внесите азотные удобрения (мочевина)',
          'Добавьте компост в почву',
          'Мульчируйте органикой',
          'Проверьте pH почвы'
        ],
        severity: 'low'
      }
    ]
    
    return diseases[Math.floor(Math.random() * diseases.length)]
  }

  const saveToHistory = (result: any) => {
    const history = JSON.parse(localStorage.getItem('scanHistory') || '[]')
    history.unshift({
      ...result,
      date: new Date().toISOString(),
      image: scannedImage
    })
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
                <CardDescription>
                  Наш AI анализирует изображение растения и определяет возможные заболевания с точностью до 95%
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Button
                    size="lg"
                    className="h-32 flex flex-col gap-2"
                    onClick={handleCameraAccess}
                    disabled={isScanning}
                  >
                    <Camera className="w-8 h-8" />
                    <span>Открыть камеру</span>
                  </Button>
                  
                  <label className="cursor-pointer">
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleImageUpload}
                      disabled={isScanning}
                    />
                    <div className="h-32 flex flex-col gap-2 items-center justify-center border-2 border-dashed border-primary rounded-lg hover:bg-primary/5 transition-colors">
                      <Upload className="w-8 h-8 text-primary" />
                      <span className="font-medium">Загрузить фото</span>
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

          {scanResult && (
            <ScanResult 
              result={scanResult} 
              image={scannedImage}
              onNewScan={() => {
                setScanResult(null)
                setScannedImage(null)
              }}
            />
          )}

          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold">История сканирований</h2>
            <Button
              variant="outline"
              onClick={() => setShowHistory(!showHistory)}
            >
              <History className="w-4 h-4 mr-2" />
              {showHistory ? 'Скрыть' : 'Показать'}
            </Button>
          </div>

          {showHistory && <ScanHistory />}
        </div>
      </main>

      <Footer />
    </div>
  )
}
