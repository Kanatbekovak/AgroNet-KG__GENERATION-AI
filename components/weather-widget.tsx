'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Cloud, CloudRain, Sun, Wind } from 'lucide-react'
import { useEffect, useState } from 'react'

interface WeatherWidgetProps {
  locationType: 'field' | 'greenhouse'
}

export function WeatherWidget({ locationType }: WeatherWidgetProps) {
  const [weather, setWeather] = useState({
    temp: 18,
    condition: 'Облачно',
    humidity: 65,
    wind: 12,
    icon: Cloud
  })

  useEffect(() => {
    // In a real app, fetch weather from API using geolocation
    const mockWeather = {
      temp: Math.floor(Math.random() * 15) + 15,
      condition: ['Ясно', 'Облачно', 'Переменная облачность'][Math.floor(Math.random() * 3)],
      humidity: Math.floor(Math.random() * 20) + 60,
      wind: Math.floor(Math.random() * 10) + 5,
      icon: [Sun, Cloud, CloudRain][Math.floor(Math.random() * 3)]
    }
    setWeather(mockWeather)
  }, [])

  const Icon = weather.icon

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Icon className="w-5 h-5 text-primary" />
          {locationType === 'field' ? 'Погода сейчас' : 'Внешняя погода'}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="text-4xl font-bold">{weather.temp}°C</div>
            <p className="text-sm text-muted-foreground">{weather.condition}</p>
          </div>
          <Icon className="w-16 h-16 text-muted-foreground" />
        </div>
        
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Влажность:</span>
            <span className="font-medium">{weather.humidity}%</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Ветер:</span>
            <span className="font-medium">{weather.wind} км/ч</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
