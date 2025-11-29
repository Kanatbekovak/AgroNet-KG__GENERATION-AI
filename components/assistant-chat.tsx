'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ArrowLeft, Send, Bot, User } from 'lucide-react'
import { useState, useEffect, useRef } from 'react'

interface Message {
  role: 'user' | 'assistant'
  content: string
}

interface AssistantChatProps {
  initialMessage: string
  onBack: () => void
}

export function AssistantChat({ initialMessage, onBack }: AssistantChatProps) {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (initialMessage) {
      handleSendMessage(initialMessage)
    }
  }, [initialMessage])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const generateResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase()
    
    // Planting guides
    if (lowerMessage.includes('картофель')) {
      return `🥔 **Руководство по посадке картофеля:**

**Подготовка:**
- Выберите здоровые клубни весом 50-80г
- Проращивайте 20-30 дней на свету
- Обработайте стимулятором роста

**Посадка:**
- Глубина: 8-10 см
- Расстояние: 30-35 см между клубнями, 60-70 см между рядами
- Сроки: конец апреля - начало мая (температура почвы +8°C)

**Уход:**
- Окучивание: 2-3 раза за сезон
- Полив: 3-4 раза в засушливый период
- Подкормка: органика + минеральные удобрения

**Совет:** Используйте севооборот - не сажайте картофель после томатов и баклажанов!`
    }
    
    if (lowerMessage.includes('капуста')) {
      return `🥬 **Руководство по выращиванию капусты:**

**Рассада:**
- Посев: март-апрель
- Пересадка: через 40-50 дней
- Закаливание: за 10 дней до высадки

**Высадка в грунт:**
- Схема: 50x50 см для ранней, 60x60 см для поздней
- Глубина: до первых листьев
- Время: май, после заморозков

**Уход:**
- Регулярный полив: 2-3 раза в неделю
- Рыхление после каждого полива
- Подкормка: 3-4 раза за сезон
- Защита от вредителей: настой золы, табака

**Важно:** Капуста любит влагу - поливайте обильно!`
    }
    
    if (lowerMessage.includes('морковь')) {
      return `🥕 **Руководство по выращиванию моркови:**

**Подготовка:**
- Обработка семян: замочить на 24 часа
- Почва: рыхлая, легкая, pH 6-7
- Глубокая перекопка (30-35 см)

**Посев:**
- Срок: конец апреля - начало мая
- Глубина: 1-2 см
- Расстояние: 2-3 см, между рядами 15-20 см

**Уход:**
- Прореживание: 2 раза (5-6 см между растениями)
- Полив: регулярный, особенно в начале роста
- Рыхление: после каждого полива
- Подкормка: 2 раза за сезон

**Секрет:** Не вносите свежий навоз - морковь будет корявой!`
    }

    // Soil improvement
    if (lowerMessage.includes('компост') || lowerMessage.includes('почв')) {
      return `🌱 **Улучшение почвы и компостирование:**

**Создание компоста:**
- Зеленая масса (трава, листья) - 60%
- Коричневая масса (ветки, солома) - 30%
- Навоз или ускоритель компоста - 10%
- Перемешивайте каждые 2 недели

**pH почвы:**
- Кислая (pH < 6): добавьте известь, доломитовую муку
- Щелочная (pH > 7): внесите торф, серу
- Оптимальный pH для большинства культур: 6-7

**Севооборот:**
1. Капустные (капуста, редис)
2. Тыквенные (огурцы, кабачки)
3. Пасленовые (томаты, картофель)
4. Бобовые (горох, фасоль) - восстанавливают азот

**Совет:** Добавляйте органику осенью, а минеральные удобрения - весной!`
    }

    // Fertilizers and yield
    if (lowerMessage.includes('удобрен') || lowerMessage.includes('урожай')) {
      return `💪 **Увеличение урожайности:**

**Основные удобрения:**
- Азот (N): для роста зелени - мочевина, аммиачная селитра
- Фосфор (P): для корней и плодов - суперфосфат
- Калий (K): для иммунитета - сульфат калия

**Схема подкормки:**
1. Весна: азотные удобрения (рост)
2. Цветение: фосфорно-калийные (завязь)
3. Плодоношение: калийные (вкус и лежкость)

**Органические альтернативы:**
- Компост: универсальное удобрение
- Зола: калий и микроэлементы
- Настой крапивы: азот и стимулятор
- Биогумус: все необходимое в доступной форме

**Важно:** Не перекармливайте растения - избыток хуже недостатка!`
    }

    if (lowerMessage.includes('полив') || lowerMessage.includes('вод')) {
      return `💧 **Правильный полив овощей:**

**Общие правила:**
- Поливайте утром или вечером
- Вода должна быть теплой (+20-25°C)
- Избегайте попадания на листья
- Лучше редко и обильно, чем часто и понемногу

**Нормы полива:**
- Капуста: 20-30 л/м² 2-3 раза в неделю
- Огурцы: 10-15 л/м² ежедневно в жару
- Томаты: 15-20 л/м² 1-2 раза в неделю
- Морковь: 10 л/м² 1 раз в неделю

**В засуху:**
- Увеличьте частоту, но не объем
- Мульчируйте почву (сохраняет влагу)
- Поливайте вечером
- Установите капельный полив

**Признаки проблем:**
- Вялые листья утром = недостаток воды
- Пожелтение листьев = переизбыток воды`
    }

    // Default response
    return `Спасибо за ваш вопрос! 

Я могу помочь вам с:
- Руководствами по посадке (картофель, капуста, морковь)
- Улучшением почвы и компостированием
- Удобрениями и увеличением урожайности
- Правильным поливом и уходом
- Борьбой с вредителями
- Новыми методами земледелия

Задайте более конкретный вопрос, и я дам подробный ответ! Например:
"Как правильно посадить картофель?" или "Какие удобрения использовать для томатов?"`
  }

  const handleSendMessage = async (messageText?: string) => {
    const textToSend = messageText || input
    if (!textToSend.trim()) return

    const userMessage: Message = { role: 'user', content: textToSend }
    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsTyping(true)

    // Simulate typing delay
    setTimeout(() => {
      const response = generateResponse(textToSend)
      const assistantMessage: Message = { role: 'assistant', content: response }
      setMessages(prev => [...prev, assistantMessage])
      setIsTyping(false)
    }, 1000)
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl py-6">
      <div className="mb-4">
        <Button variant="ghost" onClick={onBack}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Назад к категориям
        </Button>
      </div>

      <Card className="h-[calc(100vh-200px)] flex flex-col">
        <CardHeader className="border-b">
          <CardTitle className="flex items-center gap-2">
            <Bot className="w-5 h-5 text-primary" />
            AI Помощник фермера
          </CardTitle>
        </CardHeader>

        <CardContent className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex gap-3 ${
                message.role === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              {message.role === 'assistant' && (
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                  <Bot className="w-4 h-4 text-primary-foreground" />
                </div>
              )}
              
              <div
                className={`max-w-[80%] rounded-lg p-4 whitespace-pre-wrap ${
                  message.role === 'user'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted'
                }`}
              >
                {message.content}
              </div>

              {message.role === 'user' && (
                <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
                  <User className="w-4 h-4 text-accent-foreground" />
                </div>
              )}
            </div>
          ))}

          {isTyping && (
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                <Bot className="w-4 h-4 text-primary-foreground" />
              </div>
              <div className="bg-muted rounded-lg p-4">
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </CardContent>

        <div className="border-t p-4">
          <div className="flex gap-2">
            <Input
              placeholder="Задайте вопрос..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault()
                  handleSendMessage()
                }
              }}
            />
            <Button onClick={() => handleSendMessage()} disabled={!input.trim() || isTyping}>
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}
