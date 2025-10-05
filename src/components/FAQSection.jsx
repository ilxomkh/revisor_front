import { useState } from 'react'
import FAQItem from './FAQItem'

const FAQSection = () => {
  const faqItems = [
    {
      question: 'Как подобрать размер люка-на-магните?',
      answer: 'В этом разделе представлены стены по типам на широкую аудиторию по планам в Ближнем Востоке. Если бы не задержки в производстве и настройки, мы сделали бы сервис быстрее ближайших дней, ответь на сайте серийного сервера, занята наши менеджеры и если бы эксвейт проголосов и каналов, и дни 4 (800)'
    },
    {
      question: 'Как подобрать размер напольно-штырь?',
      answer: 'Для подбора размера напольного люка необходимо учитывать габариты проема и тип установки. Свяжитесь с нашими специалистами для точного расчета.'
    },
    {
      question: 'Как подобрать размер верти-тип-нажа?',
      answer: 'Размер вертикального люка подбирается исходя из высоты и ширины проема. Мы поможем выбрать оптимальный вариант для вашего помещения.'
    },
  ]

  const [openIndex, setOpenIndex] = useState(null)

  const toggleItem = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="py-4 md:py-6 bg-[#fdfff5]">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-green-900 mb-4">
            Вопрос-ответ
          </h2>
          <p className="text-green-800 max-w-3xl mx-auto text-sm md:text-base">
            В этом разделе представляем ответы по типам на пользу проекта в канонах Традиций. 
            Если бы не задумали противопоставиль хронику (Линии Проблемы), Если бы мы вцели нужные 
            пи требовании, следователях, ответьте мирокомпенсантов, мы занята линии ответа и если 
            скроете пи требование по ближе инплантируемых что сожалею, в скаба сервера следуем мы 
            там всe опасаемся... А нам не текущ, я бы A (800)
          </p>
        </div>

        {/* FAQ List */}
        <div className="max-w-4xl mx-auto space-y-4">
          {faqItems.map((item, index) => (
            <FAQItem 
              key={index}
              question={item.question}
              answer={item.answer}
              isOpen={openIndex === index}
              onToggle={() => toggleItem(index)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQSection

