'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import Image from 'next/image'

interface DiseaseGalleryProps {
  culture: string
  region: string
  onClose: () => void
}

export function DiseaseGallery({ culture, region, onClose }: DiseaseGalleryProps) {
  const galleryData = {
    apple: [
      { name: 'Парша', src: '/gallery/apple_scab.jpg' },
      { name: 'Мучнистая роса', src: '/gallery/apple_mildew.jpg' }
    ],
    tomato: [
      { name: 'Фитофтороз', src: '/gallery/tomato_late_blight.jpg' },
      { name: 'Септориоз', src: '/gallery/tomato_septoria.jpg' }
    ],
    potato: [
      { name: 'Фитофтороз', src: '/gallery/potato_late_blight.jpg' },
      { name: 'Парша', src: '/gallery/potato_scab.jpg' }
    ]
  }

  const plants = galleryData[culture as keyof typeof galleryData] || []

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-auto">
      <Card className="w-full max-w-3xl">
        <CardHeader>
          <CardTitle>Фотогалерея болезней ({culture}, {region})</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {plants.map((d, i) => (
            <div key={i} className="border rounded-lg overflow-hidden">
              <div className="relative w-full h-48">
                <Image src={d.src} alt={d.name} fill className="object-cover" />
              </div>
              <div className="p-2 font-medium text-center">{d.name}</div>
            </div>
          ))}
        </CardContent>
        <div className="flex justify-end p-4">
          <Button variant="outline" onClick={onClose}>Закрыть</Button>
        </div>
      </Card>
    </div>
  )
}
