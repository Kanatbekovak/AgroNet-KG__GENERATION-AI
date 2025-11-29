module.exports=[81165,a=>{"use strict";var b=a.i(87924),c=a.i(70382),d=a.i(28887),e=a.i(40695),f=a.i(3130),g=a.i(5522),h=a.i(70106);let i=(0,h.default)("Sprout",[["path",{d:"M7 20h10",key:"e6iznv"}],["path",{d:"M10 20c5.5-2.5.8-6.4 3-10",key:"161w41"}],["path",{d:"M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z",key:"9gtqwd"}],["path",{d:"M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z",key:"bkxnd2"}]]),j=(0,h.default)("TrendingUp",[["polyline",{points:"22 7 13.5 15.5 8.5 10.5 2 17",key:"126l90"}],["polyline",{points:"16 7 22 7 22 13",key:"kwv8wd"}]]),k=(0,h.default)("Lightbulb",[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",key:"1gvzjb"}],["path",{d:"M9 18h6",key:"x1upvd"}],["path",{d:"M10 22h4",key:"ceow96"}]]),l=(0,h.default)("Send",[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]]),m=(0,h.default)("Bot",[["path",{d:"M12 8V4H8",key:"hb8ula"}],["rect",{width:"16",height:"12",x:"4",y:"8",rx:"2",key:"enze0r"}],["path",{d:"M2 14h2",key:"vft8re"}],["path",{d:"M20 14h2",key:"4cs60a"}],["path",{d:"M15 13v2",key:"1xurst"}],["path",{d:"M9 13v2",key:"rq6x2g"}]]);var n=a.i(72131);let o=(0,h.default)("ArrowLeft",[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]);var p=a.i(46842);function q({initialMessage:a,onBack:c}){let[d,h]=(0,n.useState)([]),[i,j]=(0,n.useState)(""),[k,q]=(0,n.useState)(!1),r=(0,n.useRef)(null);(0,n.useEffect)(()=>{a&&s(a)},[a]),(0,n.useEffect)(()=>{r.current?.scrollIntoView({behavior:"smooth"})},[d]);let s=async a=>{let b=a||i;if(!b.trim())return;let c={role:"user",content:b};h(a=>[...a,c]),j(""),q(!0),setTimeout(()=>{let a,c={role:"assistant",content:(a=b.toLowerCase()).includes("картофель")?`🥔 **Руководство по посадке картофеля:**

**Подготовка:**
- Выберите здоровые клубни весом 50-80г
- Проращивайте 20-30 дней на свету
- Обработайте стимулятором роста

**Посадка:**
- Глубина: 8-10 см
- Расстояние: 30-35 см между клубнями, 60-70 см между рядами
- Сроки: конец апреля - начало мая (температура почвы +8\xb0C)

**Уход:**
- Окучивание: 2-3 раза за сезон
- Полив: 3-4 раза в засушливый период
- Подкормка: органика + минеральные удобрения

**Совет:** Используйте севооборот - не сажайте картофель после томатов и баклажанов!`:a.includes("капуста")?`🥬 **Руководство по выращиванию капусты:**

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

**Важно:** Капуста любит влагу - поливайте обильно!`:a.includes("морковь")?`🥕 **Руководство по выращиванию моркови:**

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

**Секрет:** Не вносите свежий навоз - морковь будет корявой!`:a.includes("компост")||a.includes("почв")?`🌱 **Улучшение почвы и компостирование:**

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

**Совет:** Добавляйте органику осенью, а минеральные удобрения - весной!`:a.includes("удобрен")||a.includes("урожай")?`💪 **Увеличение урожайности:**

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

**Важно:** Не перекармливайте растения - избыток хуже недостатка!`:a.includes("полив")||a.includes("вод")?`💧 **Правильный полив овощей:**

**Общие правила:**
- Поливайте утром или вечером
- Вода должна быть теплой (+20-25\xb0C)
- Избегайте попадания на листья
- Лучше редко и обильно, чем часто и понемногу

**Нормы полива:**
- Капуста: 20-30 л/м\xb2 2-3 раза в неделю
- Огурцы: 10-15 л/м\xb2 ежедневно в жару
- Томаты: 15-20 л/м\xb2 1-2 раза в неделю
- Морковь: 10 л/м\xb2 1 раз в неделю

**В засуху:**
- Увеличьте частоту, но не объем
- Мульчируйте почву (сохраняет влагу)
- Поливайте вечером
- Установите капельный полив

**Признаки проблем:**
- Вялые листья утром = недостаток воды
- Пожелтение листьев = переизбыток воды`:`Спасибо за ваш вопрос! 

Я могу помочь вам с:
- Руководствами по посадке (картофель, капуста, морковь)
- Улучшением почвы и компостированием
- Удобрениями и увеличением урожайности
- Правильным поливом и уходом
- Борьбой с вредителями
- Новыми методами земледелия

Задайте более конкретный вопрос, и я дам подробный ответ! Например:
"Как правильно посадить картофель?" или "Какие удобрения использовать для томатов?"`};h(a=>[...a,c]),q(!1)},1e3)};return(0,b.jsxs)("div",{className:"container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl py-6",children:[(0,b.jsx)("div",{className:"mb-4",children:(0,b.jsxs)(e.Button,{variant:"ghost",onClick:c,children:[(0,b.jsx)(o,{className:"w-4 h-4 mr-2"}),"Назад к категориям"]})}),(0,b.jsxs)(f.Card,{className:"h-[calc(100vh-200px)] flex flex-col",children:[(0,b.jsx)(f.CardHeader,{className:"border-b",children:(0,b.jsxs)(f.CardTitle,{className:"flex items-center gap-2",children:[(0,b.jsx)(m,{className:"w-5 h-5 text-primary"}),"AI Помощник фермера"]})}),(0,b.jsxs)(f.CardContent,{className:"flex-1 overflow-y-auto p-6 space-y-4",children:[d.map((a,c)=>(0,b.jsxs)("div",{className:`flex gap-3 ${"user"===a.role?"justify-end":"justify-start"}`,children:["assistant"===a.role&&(0,b.jsx)("div",{className:"w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0",children:(0,b.jsx)(m,{className:"w-4 h-4 text-primary-foreground"})}),(0,b.jsx)("div",{className:`max-w-[80%] rounded-lg p-4 whitespace-pre-wrap ${"user"===a.role?"bg-primary text-primary-foreground":"bg-muted"}`,children:a.content}),"user"===a.role&&(0,b.jsx)("div",{className:"w-8 h-8 rounded-full bg-accent flex items-center justify-center flex-shrink-0",children:(0,b.jsx)(p.User,{className:"w-4 h-4 text-accent-foreground"})})]},c)),k&&(0,b.jsxs)("div",{className:"flex gap-3",children:[(0,b.jsx)("div",{className:"w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0",children:(0,b.jsx)(m,{className:"w-4 h-4 text-primary-foreground"})}),(0,b.jsx)("div",{className:"bg-muted rounded-lg p-4",children:(0,b.jsxs)("div",{className:"flex gap-1",children:[(0,b.jsx)("div",{className:"w-2 h-2 bg-primary rounded-full animate-bounce",style:{animationDelay:"0ms"}}),(0,b.jsx)("div",{className:"w-2 h-2 bg-primary rounded-full animate-bounce",style:{animationDelay:"150ms"}}),(0,b.jsx)("div",{className:"w-2 h-2 bg-primary rounded-full animate-bounce",style:{animationDelay:"300ms"}})]})})]}),(0,b.jsx)("div",{ref:r})]}),(0,b.jsx)("div",{className:"border-t p-4",children:(0,b.jsxs)("div",{className:"flex gap-2",children:[(0,b.jsx)(g.Input,{placeholder:"Задайте вопрос...",value:i,onChange:a=>j(a.target.value),onKeyDown:a=>{"Enter"!==a.key||a.shiftKey||(a.preventDefault(),s())}}),(0,b.jsx)(e.Button,{onClick:()=>s(),disabled:!i.trim()||k,children:(0,b.jsx)(l,{className:"w-4 h-4"})})]})})]})]})}let r=[{id:"planting",title:"Посев",icon:i,plants:["Картофель","Капуста","Морковь"],color:"bg-primary"},{id:"soil",title:"Улучшение земли",icon:j,topics:["Компостирование","pH почвы","Севооборот"],color:"bg-secondary"},{id:"yield",title:"Увеличение продукции",icon:j,topics:["Удобрения","Полив","Защита от вредителей"],color:"bg-accent"},{id:"innovation",title:"Новые возможности",icon:k,topics:["Гидропоника","Вертикальное земледелие","Умные теплицы"],color:"bg-chart-4"}];function s(){let[a,h]=(0,n.useState)(null),[j,k]=(0,n.useState)(null),[o,p]=(0,n.useState)(""),[s,t]=(0,n.useState)(!1),[u,v]=(0,n.useState)(""),w=a=>{k(a),v(`Расскажите подробнее про ${a.toLowerCase()}`),t(!0)},x=()=>{o.trim()&&(v(o),t(!0))};return s?(0,b.jsxs)("div",{className:"min-h-screen flex flex-col",children:[(0,b.jsx)(c.Header,{}),(0,b.jsx)("main",{className:"flex-1",children:(0,b.jsx)(q,{initialMessage:u,onBack:()=>{t(!1),p(""),v("")}})}),(0,b.jsx)(d.Footer,{})]}):(0,b.jsxs)("div",{className:"min-h-screen flex flex-col",children:[(0,b.jsx)(c.Header,{}),(0,b.jsx)("main",{className:"flex-1 py-12",children:(0,b.jsxs)("div",{className:"container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl",children:[(0,b.jsxs)("div",{className:"text-center mb-12",children:[(0,b.jsx)("div",{className:"w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4",children:(0,b.jsx)(m,{className:"w-8 h-8 text-primary"})}),(0,b.jsx)("h1",{className:"text-4xl font-bold mb-4",children:"AI Помощник фермера"}),(0,b.jsx)("p",{className:"text-lg text-muted-foreground max-w-2xl mx-auto",children:"Получите экспертные советы по выращиванию, уходу за почвой и увеличению урожайности"})]}),(0,b.jsxs)(f.Card,{className:"mb-8",children:[(0,b.jsxs)(f.CardHeader,{children:[(0,b.jsx)(f.CardTitle,{children:"Задайте свой вопрос"}),(0,b.jsx)(f.CardDescription,{children:"Спросите что угодно о сельском хозяйстве, и наш AI даст подробный ответ"})]}),(0,b.jsx)(f.CardContent,{children:(0,b.jsxs)("div",{className:"flex gap-2",children:[(0,b.jsx)(g.Input,{placeholder:"Например: Когда лучше сажать помидоры в теплице?",value:o,onChange:a=>p(a.target.value),onKeyDown:a=>{"Enter"===a.key&&x()},className:"flex-1"}),(0,b.jsxs)(e.Button,{onClick:x,disabled:!o.trim(),children:[(0,b.jsx)(l,{className:"w-4 h-4 mr-2"}),"Спросить"]})]})})]}),(0,b.jsxs)("div",{className:"mb-8",children:[(0,b.jsx)("h2",{className:"text-2xl font-bold mb-6",children:"Популярные категории"}),(0,b.jsx)("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4",children:r.map(c=>{let d=c.icon,e=a===c.id;return(0,b.jsx)(f.Card,{className:`cursor-pointer transition-all hover:scale-105 ${e?"border-2 border-primary":""}`,onClick:()=>{var b;h((b=c.id)===a?null:b),k(null)},children:(0,b.jsxs)(f.CardHeader,{children:[(0,b.jsx)("div",{className:`w-12 h-12 rounded-lg ${c.color} bg-opacity-10 flex items-center justify-center mb-2`,children:(0,b.jsx)(d,{className:"w-6 h-6",style:{color:"var(--color-primary)"}})}),(0,b.jsx)(f.CardTitle,{className:"text-lg",children:c.title})]})},c.id)})})]}),a&&(0,b.jsxs)(f.Card,{className:"animate-in fade-in slide-in-from-bottom-4 duration-300",children:[(0,b.jsxs)(f.CardHeader,{children:[(0,b.jsx)(f.CardTitle,{children:r.find(b=>b.id===a)?.title}),(0,b.jsx)(f.CardDescription,{children:"Выберите тему для получения руководства"})]}),(0,b.jsx)(f.CardContent,{children:(0,b.jsxs)("div",{className:"grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3",children:["planting"===a&&r[0].plants?.map(a=>(0,b.jsxs)(e.Button,{variant:"outline",className:"justify-start h-auto py-4",onClick:()=>w(a),children:[(0,b.jsx)(i,{className:"w-4 h-4 mr-2"}),a]},a)),"planting"!==a&&r.find(b=>b.id===a)?.topics?.map(a=>(0,b.jsx)(e.Button,{variant:"outline",className:"justify-start h-auto py-4",onClick:()=>w(a),children:a},a))]})})]}),(0,b.jsxs)("div",{className:"mt-8",children:[(0,b.jsx)("h2",{className:"text-2xl font-bold mb-6",children:"Частые вопросы"}),(0,b.jsx)("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:["Как правильно поливать овощи в засушливый период?","Какие удобрения лучше использовать для картофеля?","Как бороться с колорадским жуком без химии?","Когда начинать подкормку томатов?"].map((a,c)=>(0,b.jsx)(f.Card,{className:"cursor-pointer hover:border-primary transition-colors",onClick:()=>{v(a),t(!0)},children:(0,b.jsx)(f.CardContent,{className:"pt-6",children:(0,b.jsx)("p",{className:"font-medium",children:a})})},c))})]})]})}),(0,b.jsx)(d.Footer,{})]})}a.s(["default",()=>s],81165)}];

//# sourceMappingURL=app_assistant_page_tsx_eaf20924._.js.map