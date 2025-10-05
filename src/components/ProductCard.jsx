const ProductCard = ({ name, image, description, price, rating = 5 }) => {
  return (
    <div className="w-full max-w-sm bg-[#f9fceb] border border-gray-100 rounded-xl  duration-300 group cursor-pointer overflow-hidden">
      {/* Product Image */}
      <div className="relative bg-[#f9fceb] flex items-center justify-center">
        <img
          src={image}
          alt={name}
          className="object-contain p-6 w-full h-56 group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Product Info */}
      <div className="px-5 pb-5">
        <h3 className="text-lg font-semibold tracking-tight text-green-900 group-hover:text-green-800 transition-colors duration-200 line-clamp-2">
          {name}
        </h3>
        <p className="text-sm text-green-700 mt-2 line-clamp-2">{description}</p>
      </div>
    </div>
  )
}

export default ProductCard
