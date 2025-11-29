'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { useEffect, useState } from 'react'
import Image from 'next/image'

export function ScanHistory() {
  const [history, setHistory] = useState<any[]>([])

  useEffect(() => {
    const stored = localStorage.getItem('scanHistory')
    if (stored) {
      setHistory(JSON.parse(stored))
    }
  }, [])

  if (history.length === 0) {
    return (
      <Card>
        <CardContent className="py-12 text-center text-muted-foreground">
          <p>История сканирований пуста</p>
          <p className="text-sm mt-2">Выполните первое сканирование, чтобы увидеть историю</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {history.map((item, index) => (
        <Card key={index} className="hover:border-primary transition-colors">
          <CardContent className="p-4">
            <div className="flex gap-4">
              {item.image && (
                <div className="relative w-20 h-20 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                  <Image
                    src={item.image || "/placeholder.svg"}
                    alt="Scan"
                    fill
                    className="object-cover"
                  />
                </div>
              )}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h3 className="font-semibold truncate">{item.name}</h3>
                  <Badge variant="outline" className="text-xs">
                    {item.confidence}%
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
                  {item.description}
                </p>
                <p className="text-xs text-muted-foreground">
                  {new Date(item.date).toLocaleString('ru-RU')}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
