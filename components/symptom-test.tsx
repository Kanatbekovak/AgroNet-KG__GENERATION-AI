'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'

interface SymptomTestProps {
  culture: string
  region: string
  onClose: () => void
}

export function SymptomTest({ culture, region, onClose }: SymptomTestProps) {
  const [part, setPart] = useState('')
  const [symptoms, setSymptoms] = useState<string[]>([])
  const [result, setResult] = useState<string[]>([])

  const allSymptoms = {
    leaves: ['Пятна', 'Белый налет', 'Желтизна', 'Дырки'],
    fruits: ['Пятна на плодах', 'Трещины', 'Гниль'],
    stem: ['Пятна на стебле', 'Увядание', 'Наросты']
  }

  const handleSymptomChange = (symptom: string) => {
    setSymptoms(prev =>
      prev.includes(symptom) ? prev.filter(s => s !== symptom) : [...prev, symptom]
    )
  }

  const handleAnalyze = () => {
    // Демка: просто фильтруем случайные болезни
    const mockDiseases = {
      apple: ['Парша', 'Мучнистая роса', 'Ржавчина'],
      tomato: ['Фитофтороз', 'Септориоз', 'Мозаика'],
      potato: ['Фитофтороз', 'Парша', 'Черная ножка']
    }
    setResult(mockDiseases[culture as keyof typeof mockDiseases].slice(0, 2))
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-lg overflow-auto">
        <CardHeader>
          <CardTitle>Тест по симптомам ({culture}, {region})</CardTitle>
          <CardDescription>Выберите часть растения и симптомы</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="font-medium">Часть растения:</label>
            <select className="border p-2 rounded w-full mt-1" value={part} onChange={e => setPart(e.target.value)}>
              <option value="">Выберите</option>
              <option value="leaves">Листья</option>
              <option value="fruits">Плоды</option>
              <option value="stem">Стебель</option>
            </select>
          </div>

          {part && (
            <div>
              <label className="font-medium">Симптомы:</label>
              <div className="flex flex-col gap-2 mt-1">
                {allSymptoms[part as keyof typeof allSymptoms].map((symptom, i) => (
                  <label key={i} className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={symptoms.includes(symptom)}
                      onChange={() => handleSymptomChange(symptom)}
                    />
                    {symptom}
                  </label>
                ))}
              </div>
            </div>
          )}

          <div className="flex gap-2 mt-4">
            <Button onClick={handleAnalyze}>Анализировать симптомы</Button>
            <Button variant="outline" onClick={onClose}>Закрыть</Button>
          </div>

          {result.length > 0 && (
            <div className="mt-4">
              <h3 className="font-semibold">Возможные болезни:</h3>
              <ul className="list-disc pl-5 mt-1">
                {result.map((d, i) => (
                  <li key={i}>{d}</li>
                ))}
              </ul>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
