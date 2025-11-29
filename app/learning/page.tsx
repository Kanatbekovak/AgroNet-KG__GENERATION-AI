'use client'

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Coins, Play, CheckCircle2, Lock, Trophy } from 'lucide-react'
import { useState, useEffect } from 'react'
import Link from 'next/link'

interface Course {
  id: string
  title: string
  description: string
  duration: string
  lessons: number
  coins: number
  difficulty: string
  category: string
  progress: number
  completed: boolean
  locked: boolean
}

const courses: Course[] = [
  {
    id: '1',
    title: 'Основы органического земледелия',
    description: 'Научитесь выращивать здоровые культуры без химических удобрений',
    duration: '2 часа',
    lessons: 8,
    coins: 150,
    difficulty: 'Начальный',
    category: 'Агрономия',
    progress: 0,
    completed: false,
    locked: false
  },
  {
    id: '2',
    title: 'Система капельного орошения',
    description: 'Установка и настройка эффективной системы полива',
    duration: '1.5 часа',
    lessons: 6,
    coins: 120,
    difficulty: 'Средний',
    category: 'Технологии',
    progress: 0,
    completed: false,
    locked: false
  },
  {
    id: '3',
    title: 'Борьба с вредителями',
    description: 'Эффективные методы защиты урожая от болезней и насекомых',
    duration: '2.5 часа',
    lessons: 10,
    coins: 200,
    difficulty: 'Средний',
    category: 'Защита растений',
    progress: 0,
    completed: false,
    locked: false
  },
  {
    id: '4',
    title: 'Гидропоника для начинающих',
    description: 'Выращивание растений без почвы - будущее сельского хозяйства',
    duration: '3 часа',
    lessons: 12,
    coins: 250,
    difficulty: 'Продвинутый',
    category: 'Инновации',
    progress: 0,
    completed: false,
    locked: true
  }
]

export default function LearningPage() {
  const [userCourses, setUserCourses] = useState<Course[]>(courses)
  const [totalCoins, setTotalCoins] = useState(0)

  useEffect(() => {
    const savedProgress = localStorage.getItem('learningProgress')
    if (savedProgress) {
      setUserCourses(JSON.parse(savedProgress))
    }

    const coins = parseInt(localStorage.getItem('userCoins') || '0')
    setTotalCoins(coins)
  }, [])

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-4xl font-bold mb-2">Обучающая платформа</h1>
              <p className="text-muted-foreground">
                Проходите курсы и зарабатывайте монеты
              </p>
            </div>

            <Card className="w-48">
              <CardContent className="pt-6">
                <div className="flex items-center gap-2 mb-2">
                  <Coins className="w-5 h-5 text-accent" />
                  <span className="font-semibold">Ваши монеты</span>
                </div>
                <div className="text-3xl font-bold text-accent">{totalCoins}</div>
              </CardContent>
            </Card>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <Card>
              <CardContent className="pt-6">
                <div className="text-2xl font-bold mb-1">
                  {userCourses.filter(c => c.completed).length}
                </div>
                <p className="text-sm text-muted-foreground">Пройдено курсов</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="text-2xl font-bold mb-1">
                  {userCourses.filter(c => c.progress > 0 && !c.completed).length}
                </div>
                <p className="text-sm text-muted-foreground">В процессе</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="text-2xl font-bold mb-1">
                  {totalCoins}
                </div>
                <p className="text-sm text-muted-foreground">Заработано монет</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="text-2xl font-bold mb-1 flex items-center gap-1">
                  <Trophy className="w-5 h-5 text-accent" />
                  {Math.floor(totalCoins / 100)}
                </div>
                <p className="text-sm text-muted-foreground">Достижения</p>
              </CardContent>
            </Card>
          </div>

          {/* Courses */}
          <div className="space-y-6">
            {userCourses.map((course) => (
              <Card key={course.id} className={course.locked ? 'opacity-60' : 'hover:border-primary transition-colors'}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <CardTitle>{course.title}</CardTitle>
                        {course.completed && (
                          <CheckCircle2 className="w-5 h-5 text-primary" />
                        )}
                        {course.locked && (
                          <Lock className="w-5 h-5 text-muted-foreground" />
                        )}
                      </div>
                      <CardDescription>{course.description}</CardDescription>
                    </div>

                    <Badge variant="outline" className="ml-4">
                      <Coins className="w-3 h-3 mr-1" />
                      {course.coins}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap items-center gap-4 mb-4 text-sm text-muted-foreground">
                    <span>{course.lessons} уроков</span>
                    <span>•</span>
                    <span>{course.duration}</span>
                    <span>•</span>
                    <Badge variant="secondary">{course.difficulty}</Badge>
                    <span>•</span>
                    <Badge variant="secondary">{course.category}</Badge>
                  </div>

                  {course.progress > 0 && !course.completed && (
                    <div className="mb-4">
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-muted-foreground">Прогресс</span>
                        <span className="font-medium">{course.progress}%</span>
                      </div>
                      <Progress value={course.progress} />
                    </div>
                  )}

                  <Link href={course.locked ? '#' : `/learning/${course.id}`}>
                    <Button disabled={course.locked}>
                      {course.locked ? (
                        <>
                          <Lock className="w-4 h-4 mr-2" />
                          Заблокировано
                        </>
                      ) : course.completed ? (
                        <>
                          <CheckCircle2 className="w-4 h-4 mr-2" />
                          Пересмотреть
                        </>
                      ) : course.progress > 0 ? (
                        'Продолжить обучение'
                      ) : (
                        <>
                          <Play className="w-4 h-4 mr-2" />
                          Начать курс
                        </>
                      )}
                    </Button>
                  </Link>

                  {course.locked && (
                    <p className="text-sm text-muted-foreground mt-2">
                      Пройдите предыдущие курсы, чтобы разблокировать
                    </p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Rewards Info */}
          <Card className="mt-8 bg-gradient-to-r from-accent/10 to-primary/10 border-accent">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Coins className="w-5 h-5 text-accent" />
                Как использовать монеты?
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  Покупайте премиум курсы и материалы
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  Получайте скидки на продукты в маркетплейсе
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  Обменивайте на консультации с экспертами
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  Участвуйте в конкурсах и розыгрышах
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  )
}
