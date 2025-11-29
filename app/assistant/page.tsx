'use client'

import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Sprout, TrendingUp, Lightbulb, Send, Bot } from 'lucide-react'
import { useState } from 'react'
import { AssistantChat } from '@/components/assistant-chat'

const categories = [
  {
    id: 'planting',
    title: 'Посев',
    icon: Sprout,
    plants: ['Картофель', 'Капуста', 'Морковь'],
    color: 'bg-primary'
  },
  {
    id: 'soil',
    title: 'Улучшение земли',
    icon: TrendingUp,
    topics: ['Компостирование', 'pH почвы', 'Севооборот'],
    color: 'bg-secondary'
  },
  {
    id: 'yield',
    title: 'Увеличение продукции',
    icon: TrendingUp,
    topics: ['Удобрения', 'Полив', 'Защита от вредителей'],
    color: 'bg-accent'
  },
  {
    id: 'innovation',
    title: 'Новые возможности',
    icon: Lightbulb,
    topics: ['Гидропоника', 'Вертикальное земледелие', 'Умные теплицы'],
    color: 'bg-chart-4'
  }
]

export default function AssistantPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null)
  const [customQuestion, setCustomQuestion] = useState('')
  const [showChat, setShowChat] = useState(false)
  const [initialMessage, setInitialMessage] = useState('')

  const handleCategoryClick = (categoryId: string) => {
    setSelectedCategory(categoryId === selectedCategory ? null : categoryId)
    setSelectedTopic(null)
  }

  const handleTopicClick = (topic: string) => {
    setSelectedTopic(topic)
    setInitialMessage(`Расскажите подробнее про ${topic.toLowerCase()}`)
    setShowChat(true)
  }

  const handleCustomQuestion = () => {
    if (customQuestion.trim()) {
      setInitialMessage(customQuestion)
      setShowChat(true)
    }
  }

  if (showChat) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <AssistantChat 
            initialMessage={initialMessage}
            onBack={() => {
              setShowChat(false)
              setCustomQuestion('')
              setInitialMessage('')
            }}
          />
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
          <div className="text-center mb-12">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Bot className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-4xl font-bold mb-4">AI Помощник фермера</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Получите экспертные советы по выращиванию, уходу за почвой и увеличению урожайности
            </p>
          </div>

          {/* Quick Ask */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Задайте свой вопрос</CardTitle>
              <CardDescription>
                Спросите что угодно о сельском хозяйстве, и наш AI даст подробный ответ
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2">
                <Input
                  placeholder="Например: Когда лучше сажать помидоры в теплице?"
                  value={customQuestion}
                  onChange={(e) => setCustomQuestion(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      handleCustomQuestion()
                    }
                  }}
                  className="flex-1"
                />
                <Button onClick={handleCustomQuestion} disabled={!customQuestion.trim()}>
                  <Send className="w-4 h-4 mr-2" />
                  Спросить
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Categories */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-6">Популярные категории</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {categories.map((category) => {
                const Icon = category.icon
                const isSelected = selectedCategory === category.id
                
                return (
                  <Card 
                    key={category.id}
                    className={`cursor-pointer transition-all hover:scale-105 ${
                      isSelected ? 'border-2 border-primary' : ''
                    }`}
                    onClick={() => handleCategoryClick(category.id)}
                  >
                    <CardHeader>
                      <div className={`w-12 h-12 rounded-lg ${category.color} bg-opacity-10 flex items-center justify-center mb-2`}>
                        <Icon className={`w-6 h-6`} style={{ color: `var(--color-primary)` }} />
                      </div>
                      <CardTitle className="text-lg">{category.title}</CardTitle>
                    </CardHeader>
                  </Card>
                )
              })}
            </div>
          </div>

          {/* Topics */}
          {selectedCategory && (
            <Card className="animate-in fade-in slide-in-from-bottom-4 duration-300">
              <CardHeader>
                <CardTitle>
                  {categories.find(c => c.id === selectedCategory)?.title}
                </CardTitle>
                <CardDescription>
                  Выберите тему для получения руководства
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {selectedCategory === 'planting' && categories[0].plants?.map((plant) => (
                    <Button
                      key={plant}
                      variant="outline"
                      className="justify-start h-auto py-4"
                      onClick={() => handleTopicClick(plant)}
                    >
                      <Sprout className="w-4 h-4 mr-2" />
                      {plant}
                    </Button>
                  ))}
                  
                  {selectedCategory !== 'planting' && categories.find(c => c.id === selectedCategory)?.topics?.map((topic) => (
                    <Button
                      key={topic}
                      variant="outline"
                      className="justify-start h-auto py-4"
                      onClick={() => handleTopicClick(topic)}
                    >
                      {topic}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Popular Questions */}
          <div className="mt-8">
            <h2 className="text-2xl font-bold mb-6">Частые вопросы</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                'Как правильно поливать овощи в засушливый период?',
                'Какие удобрения лучше использовать для картофеля?',
                'Как бороться с колорадским жуком без химии?',
                'Когда начинать подкормку томатов?'
              ].map((question, index) => (
                <Card
                  key={index}
                  className="cursor-pointer hover:border-primary transition-colors"
                  onClick={() => {
                    setInitialMessage(question)
                    setShowChat(true)
                  }}
                >
                  <CardContent className="pt-6">
                    <p className="font-medium">{question}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}


