'use client'

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { CheckCircle2, PlayCircle, Coins, ArrowRight, Award } from 'lucide-react'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

interface Lesson {
  id: string
  title: string
  duration: string
  type: 'video' | 'text' | 'quiz'
  completed: boolean
  summary?: string
}

export default function CoursePage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const [currentLesson, setCurrentLesson] = useState(0)
  const [showCompletion, setShowCompletion] = useState(false)
  const [earnedCoins, setEarnedCoins] = useState(0)

  const course = {
    id: params.id,
    title: 'Основы органического земледелия',
    coins: 150,
    lessons: [
      {
        id: '1',
        title: 'Введение в органическое земледелие',
        duration: '15 мин',
        type: 'video' as const,
        completed: false,
        summary: 'Органическое земледелие - это система производства, которая поддерживает здоровье почв, экосистем и людей. Оно опирается на экологические процессы, биоразнообразие и циклы, адаптированные к местным условиям.'
      },
      {
        id: '2',
        title: 'Подготовка почвы',
        duration: '20 мин',
        type: 'video' as const,
        completed: false,
        summary: 'Здоровая почва - основа органического земледелия. Научитесь правильно готовить грядки, улучшать структуру почвы и создавать оптимальные условия для растений без химических добавок.'
      },
      {
        id: '3',
        title: 'Компостирование',
        duration: '18 мин',
        type: 'text' as const,
        completed: false,
        summary: 'Компост - это черное золото для вашего сада. Узнайте, как правильно создавать компост из органических отходов, какие материалы использовать и как ускорить процесс разложения.'
      },
      {
        id: '4',
        title: 'Севооборот и планирование',
        duration: '22 мин',
        type: 'video' as const,
        completed: false,
        summary: 'Правильное чередование культур помогает поддерживать плодородие почвы и предотвращать болезни. Научитесь планировать посадки на несколько лет вперед.'
      }
    ] as Lesson[]
  }

  const handleCompleteLesson = () => {
    const lessons = [...course.lessons]
    lessons[currentLesson].completed = true
    
    if (currentLesson < lessons.length - 1) {
      setCurrentLesson(currentLesson + 1)
    } else {
      // Course completed
      const coins = parseInt(localStorage.getItem('userCoins') || '0')
      const newTotal = coins + course.coins
      localStorage.setItem('userCoins', newTotal.toString())
      setEarnedCoins(course.coins)
      setShowCompletion(true)
    }
  }

  const completedLessons = course.lessons.filter(l => l.completed).length
  const progress = (completedLessons / course.lessons.length) * 100

  if (showCompletion) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 py-12">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-2xl">
            <Card className="text-center">
              <CardHeader>
                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Award className="w-10 h-10 text-primary" />
                </div>
                <CardTitle className="text-3xl">Поздравляем!</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-lg text-muted-foreground">
                  Вы успешно завершили курс "{course.title}"
                </p>

                <div className="bg-gradient-to-r from-accent/10 to-primary/10 p-6 rounded-lg border border-accent">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <Coins className="w-8 h-8 text-accent" />
                    <span className="text-4xl font-bold text-accent">+{earnedCoins}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">Монет заработано</p>
                </div>

                <div className="space-y-2">
                  <p className="font-semibold">Что вы освоили:</p>
                  <ul className="space-y-1 text-sm text-left">
                    {course.lessons.map((lesson) => (
                      <li key={lesson.id} className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-primary" />
                        {lesson.title}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex gap-4">
                  <Button className="flex-1" onClick={() => router.push('/learning')}>
                    К курсам
                  </Button>
                  <Button variant="outline" className="flex-1" onClick={() => router.push('/profile')}>
                    Мой профиль
                  </Button>
                </div>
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
          <Button variant="ghost" className="mb-6" onClick={() => router.back()}>
            ← Назад к курсам
          </Button>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Course Content */}
            <div className="lg:col-span-2 space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <CardTitle className="text-2xl mb-2">{course.title}</CardTitle>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline">
                          <Coins className="w-3 h-3 mr-1" />
                          {course.coins} монет
                        </Badge>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-muted-foreground">Прогресс курса</span>
                      <span className="font-medium">{Math.round(progress)}%</span>
                    </div>
                    <Progress value={progress} />
                  </div>
                </CardHeader>
              </Card>

              {/* Current Lesson */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <PlayCircle className="w-5 h-5 text-primary" />
                    {course.lessons[currentLesson].title}
                  </CardTitle>
                  <Badge variant="secondary" className="w-fit">
                    {course.lessons[currentLesson].duration}
                  </Badge>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Video Player Placeholder */}
                  <div className="relative aspect-video bg-muted rounded-lg flex items-center justify-center">
                    <PlayCircle className="w-16 h-16 text-primary" />
                  </div>

                  {/* Lesson Content */}
                  <div className="prose max-w-none">
                    <p className="text-muted-foreground leading-relaxed">
                      {course.lessons[currentLesson].summary}
                    </p>

                    <div className="bg-primary/10 p-4 rounded-lg border border-primary mt-6">
                      <h3 className="font-semibold mb-2 text-base">Ключевые моменты:</h3>
                      <ul className="space-y-1 text-sm">
                        <li>• Используйте только натуральные материалы</li>
                        <li>• Следите за балансом азота и углерода</li>
                        <li>• Регулярно проверяйте pH почвы</li>
                        <li>• Применяйте севооборот для здоровья почвы</li>
                      </ul>
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-4 border-t">
                    <Button
                      variant="outline"
                      disabled={currentLesson === 0}
                      onClick={() => setCurrentLesson(currentLesson - 1)}
                    >
                      Предыдущий урок
                    </Button>

                    <Button onClick={handleCompleteLesson}>
                      {currentLesson < course.lessons.length - 1 ? (
                        <>
                          Следующий урок
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </>
                      ) : (
                        <>
                          Завершить курс
                          <CheckCircle2 className="w-4 h-4 ml-2" />
                        </>
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Lesson List */}
            <div>
              <Card>
                <CardHeader>
                  <CardTitle>Уроки курса</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {course.lessons.map((lesson, index) => (
                    <button
                      key={lesson.id}
                      onClick={() => setCurrentLesson(index)}
                      className={`w-full text-left p-3 rounded-lg border transition-colors ${
                        index === currentLesson
                          ? 'border-primary bg-primary/5'
                          : 'border-border hover:border-primary'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className="flex-shrink-0 mt-1">
                          {lesson.completed ? (
                            <CheckCircle2 className="w-5 h-5 text-primary" />
                          ) : (
                            <div className="w-5 h-5 rounded-full border-2 border-muted-foreground" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm mb-1">{lesson.title}</p>
                          <p className="text-xs text-muted-foreground">{lesson.duration}</p>
                        </div>
                      </div>
                    </button>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
