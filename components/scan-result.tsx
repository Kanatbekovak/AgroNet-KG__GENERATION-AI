'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { AlertCircle, CheckCircle2, AlertTriangle, RefreshCw } from 'lucide-react'
import Image from 'next/image'

interface ScanResultProps {
  result: {
    name: string
    confidence: number
    description: string
    treatment: string[]
    severity: 'low' | 'medium' | 'high'
  }
  image: string | null
  onNewScan: () => void
}

export function ScanResult({ result, image, onNewScan }: ScanResultProps) {
  const getSeverityIcon = () => {
    switch (result.severity) {
      case 'high':
        return <AlertCircle className="w-5 h-5" />
      case 'medium':
        return <AlertTriangle className="w-5 h-5" />
      case 'low':
        return <CheckCircle2 className="w-5 h-5" />
    }
  }

  const getSeverityColor = () => {
    switch (result.severity) {
      case 'high':
        return 'bg-destructive text-destructive-foreground'
      case 'medium':
        return 'bg-accent text-accent-foreground'
      case 'low':
        return 'bg-primary text-primary-foreground'
    }
  }

  const getSeverityText = () => {
    switch (result.severity) {
      case 'high':
        return 'Высокая опасность'
      case 'medium':
        return 'Средняя опасность'
      case 'low':
        return 'Низкая опасность'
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
              {getSeverityIcon()}
              <span className="ml-1">{getSeverityText()}</span>
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {image && (
              <div className="relative aspect-square rounded-lg overflow-hidden bg-muted">
                <Image
                  src={image || "/placeholder.svg"}
                  alt="Scanned plant"
                  fill
                  className="object-cover"
                />
              </div>
            )}
            
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium">Уверенность:</span>
                  <span className="text-lg font-bold text-primary">{result.confidence}%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-3">
                  <div
                    className="bg-primary h-3 rounded-full transition-all duration-500"
                    style={{ width: `${result.confidence}%` }}
                  />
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
            <Button variant="outline" className="flex-1">
              Сохранить отчет
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
