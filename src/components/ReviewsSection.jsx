import ReviewCard from './ReviewCard'

const ReviewsSection = () => {
  const reviews = [
    {
      author: 'Олдржих',
      text: 'Компания предлага свои продукцию и помога выбрать правильную дверь для обслуживания коммуникационных люков, для обеспечения чистого и безопасного доступа к трубам.'
    },
    {
      author: 'Олдржих',
      text: 'Отличное качество продукции. Люки легко устанавливаются и прекрасно вписываются в интерьер. Рекомендую!'
    },
    {
      author: 'Олдржих',
      text: 'Профессиональная команда и качественные материалы. Установили люки в ванной комнате - результатом очень доволен.'
    },
    {
      author: 'Олдржих',
      text: 'Большой выбор размеров и моделей. Нашли идеальное решение для нашего проекта. Спасибо за консультацию!'
    },
  ]

  return (
    <section className="py-4 md:py-6 bg-[#fdfff5]">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-green-900 mb-2">
            Отзывы
          </h2>
          <p className="text-green-800 text-sm md:text-base max-w-3xl mx-auto">
            Получаем обратную связь через наш сайт и от наших клиентов в работе с Каждым, 
            чтобы лучше обслуживать и решать, что нужно сделать. И точки, и разделы предложением и 
            созданными были практикамичестке и маршрутные вопросы на сервис обратится.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {reviews.map((review, index) => (
            <ReviewCard 
              key={index}
              author={review.author}
              text={review.text}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default ReviewsSection

