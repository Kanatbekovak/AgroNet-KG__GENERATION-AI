'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { CheckCircle2, Circle, Clock, AlertCircle } from 'lucide-react'
import { useState, useEffect } from 'react'

interface Task {
  id: string
  title: string
  description: string
  priority: 'high' | 'medium' | 'low'
  timeOfDay: string
  completed: boolean
}

interface DailyTasksProps {
  locationType: 'field' | 'greenhouse'
}

export function DailyTasks({ locationType }: DailyTasksProps) {
  const [tasks, setTasks] = useState<Task[]>([])

  useEffect(() => {
    const fieldTasks: Task[] = [
      {
        id: '1',
        title: 'Осмотр растений на болезни',
        description: 'После ночной влажности проверьте листья на признаки грибковых заболеваний',
        priority: 'high',
        timeOfDay: 'Утро (7:00-9:00)',
        completed: false
      },
      {
        id: '2',
        title: 'Полив картофеля',
        description: 'Температура поднимется до 24°C, полейте утром (15-20л на 1м²)',
        priority: 'high',
        timeOfDay: 'Утро (6:00-8:00)',
        completed: false
      },
      {
        id: '3',
        title: 'Рыхление междурядий',
        description: 'После вчерашнего дождя почва подсохла - время рыхлить для аэрации',
        priority: 'medium',
        timeOfDay: 'День (10:00-12:00)',
        completed: false
      },
      {
        id: '4',
        title: 'Подкормка томатов',
        description: 'Через 2 недели после высадки внесите фосфорно-калийное удобрение',
        priority: 'medium',
        timeOfDay: 'Вечер (17:00-19:00)',
        completed: false
      },
      {
        id: '5',
        title: 'Окучивание картофеля',
        description: 'Ботва достигла 15-20 см - пора первого окучивания',
        priority: 'low',
        timeOfDay: 'День (14:00-16:00)',
        completed: false
      }
    ]

    const greenhouseTasks: Task[] = [
      {
        id: '1',
        title: 'Проветривание теплицы',
        description: 'При температуре 22°C откройте форточки на 2-3 часа',
        priority: 'high',
        timeOfDay: 'Утро (9:00-12:00)',
        completed: false
      },
      {
        id: '2',
        title: 'Осмотр на вредителей',
        description: 'Проверьте нижнюю сторону листьев на тлю и белокрылку',
        priority: 'high',
        timeOfDay: 'Утро (8:00-9:00)',
        completed: false
      },
      {
        id: '3',
        title: 'Полив огурцов',
        description: 'Вчера была подкормка - сегодня обильный полив для усвоения',
        priority: 'medium',
        timeOfDay: 'Утро (7:00-8:00)',
        completed: false
      },
      {
        id: '4',
        title: 'Пасынкование томатов',
        description: 'Удалите боковые побеги длиной 5-7 см',
        priority: 'medium',
        timeOfDay: 'День (11:00-13:00)',
        completed: false
      },
      {
        id: '5',
        title: 'Контроль влажности',
        description: 'Поддерживайте влажность 65-75% для огурцов',
        priority: 'low',
        timeOfDay: 'Весь день',
        completed: false
      }
    ]

    const savedTasks = localStorage.getItem('dailyTasks')
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks))
    } else {
      setTasks(locationType === 'field' ? fieldTasks : greenhouseTasks)
    }
  }, [locationType])

  const toggleTask = (taskId: string) => {
    const updatedTasks = tasks.map(task =>
      task.id === taskId ? { ...task, completed: !task.completed } : task
    )
    setTasks(updatedTasks)
    localStorage.setItem('dailyTasks', JSON.stringify(updatedTasks))
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-destructive text-destructive-foreground'
      case 'medium':
        return 'bg-accent text-accent-foreground'
      case 'low':
        return 'bg-primary text-primary-foreground'
    }
  }

  const getPriorityText = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'Важно'
      case 'medium':
        return 'Средне'
      case 'low':
        return 'Низко'
    }
  }

  const completedCount = tasks.filter(t => t.completed).length
  const progress = (completedCount / tasks.length) * 100

  return (
    <div>
      <Card className="mb-6">
        <CardContent className="pt-6">
          <div className="flex justify-between items-center mb-2">
            <span className="font-medium">Прогресс на сегодня</span>
            <span className="font-bold text-primary">{completedCount} из {tasks.length}</span>
          </div>
          <div className="w-full bg-muted rounded-full h-3">
            <div
              className="bg-primary h-3 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </CardContent>
      </Card>

      <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
        <Clock className="w-6 h-6 text-primary" />
        Что сделать сегодня
      </h2>

      <div className="space-y-4">
        {tasks.map((task) => (
          <Card
            key={task.id}
            className={`transition-all ${task.completed ? 'opacity-60' : ''}`}
          >
            <CardContent className="pt-6">
              <div className="flex gap-4">
                <button
                  onClick={() => toggleTask(task.id)}
                  className="flex-shrink-0 mt-1"
                >
                  {task.completed ? (
                    <CheckCircle2 className="w-6 h-6 text-primary" />
                  ) : (
                    <Circle className="w-6 h-6 text-muted-foreground" />
                  )}
                </button>

                <div className="flex-1">
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <h3 className={`font-semibold text-lg ${task.completed ? 'line-through' : ''}`}>
                      {task.title}
                    </h3>
                    <Badge className={getPriorityColor(task.priority)}>
                      <AlertCircle className="w-3 h-3 mr-1" />
                      {getPriorityText(task.priority)}
                    </Badge>
                  </div>

                  <p className="text-muted-foreground mb-3">{task.description}</p>

                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span>{task.timeOfDay}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
