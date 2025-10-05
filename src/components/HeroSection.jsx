import StatCard from './StatCard'
import HeroImage from '../assets/hero-image-1.png'

const HeroSection = () => {
  const stats = [
    { 
      iconIndex: 0,
      title: '200+ ревизионных люков', 
      description: 'Под все виды отделки. Для установки в стены, полы и потолки.' 
    },
    { 
      iconIndex: 1,
      title: '200+ ревизионных люков', 
      description: 'Под все виды отделки. Для установки в стены, полы и потолки.' 
    },
    { 
      iconIndex: 2,
      title: '200+ ревизионных люков', 
      description: 'Под все виды отделки. Для установки в стены, полы и потолки.' 
    },
    { 
      iconIndex: 3,
      title: '200+ ревизионных люков', 
      description: 'Под все виды отделки. Для установки в стены, полы и потолки.' 
    },
  ]

  return (
    <section className="relative bg-white">
      <div className="relative h-screen overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-black/10"></div>
        <img 
          src={HeroImage} 
          alt="Hero Image" 
          className="w-full h-full object-cover object-center"
        />
        
        {/* <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white px-4">
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4">
            REVIZOR
          </h1>
            <p className="text-lg md:text-xl lg:text-2xl opacity-90">
              Ревизионные сантехнические люки
            </p>
          </div>
        </div> */}
      </div>

      <div className='w-full bg-[#fdfff5]'>
        <div className="container px-4 py-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {stats.map((stat, index) => (
              <StatCard 
                key={index}
                iconIndex={stat.iconIndex}
                title={stat.title}
                description={stat.description}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection