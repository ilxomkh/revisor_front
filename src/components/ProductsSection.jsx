import ProductCard from './ProductCard'
import Image1 from '../assets/Image.png'
import Image2 from '../assets/Image-1.png'
import Image3 from '../assets/Image-2.png'
import Image4 from '../assets/Image-3.png'

const ProductsSection = () => {
  const products = [
    {
      name: 'люк "ТРАНСФОРМЕР"',
      image: Image1,
      description: 'Универсальный люк с возможностью трансформации'
    },
    {
      name: 'люк "УНИВЕРСАЛ"',
      image: Image2,
      description: 'Классический вариант для любых помещений'
    },
    {
      name: 'люк "НАПОЛЬНЫЙ"',
      image: Image3,
      description: 'Напольный люк с усиленной конструкцией'
    },
    {
      name: 'люк "ANODOS"',
      image: Image4,
      description: 'Премиум решение для современных интерьеров'
    },
  ]

  return (
    <section id="products" className="py-4 md:py-6 bg-[#fdfff5]">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-green-900 mb-4">
            Ревизионные сантехнические люки
          </h2>
          <p className="text-green-800 max-w-3xl mx-auto text-sm md:text-base">
            Мы предлагаем и поможем выбрать правильную дверь для обслуживания коммуникационных люков, 
            для обеспечения чистого и безопасного доступа к трубам, для клапанов и различным инженерным 
            системам в жилых помещениях – в ванной комнате – для связи с коммунальными трубопроводами 
            при одновременном обеспечении ведущей роли – со скрытым входом в центр внимания жильцов.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-12">
          {products.map((product, index) => (
            <ProductCard 
              key={index}
              name={product.name}
              image={product.image}
              description={product.description}
            />
          ))}
        </div>

        {/* 200+ Badge */}
        <div className="text-center">
          <div className="inline-block text-green-900 px-8 py-4 rounded-lg">
            <p className="text-3xl md:text-4xl font-bold">200+ ревизионных люков</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ProductsSection

