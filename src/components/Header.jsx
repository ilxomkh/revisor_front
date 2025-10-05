import { useState, useEffect } from 'react'
import { Menu, X, ChevronDown, User, ShoppingCart, LogOut } from 'lucide-react'
import Group37Image from '../assets/Group 37.svg'
import WoodImage from '../assets/wood1.jpg'

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState(null)
  const [userMenuOpen, setUserMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    
    const handleClickOutside = (event) => {
      if (userMenuOpen && !event.target.closest('.user-menu-container')) {
        setUserMenuOpen(false)
      }
    }
    
    document.addEventListener('click', handleClickOutside)
    return () => {
      window.removeEventListener('scroll', handleScroll)
      document.removeEventListener('click', handleClickOutside)
    }
  }, [userMenuOpen])

  const navItems = [
    { label: 'Продукция', href: '#products', hasDropdown: true },
    { label: 'О компании', href: '#about' },
    { label: 'Сервис', href: '#service' },
    { label: 'Нестандартные размеры', href: '#custom' },
    { label: 'Локации магазинов', href: '#stores' },
    { label: 'Сотрудничество', href: '#partnership' },
  ]

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'shadow-2xl' : ''}`}>
       {/* Header с фоном */}
       <div 
         className="bg-cover bg-center relative"
         style={{
           backgroundImage: `url(${WoodImage})`
         }}
       >
         {/* Затемняющий слой */}
         <div className="absolute inset-0 bg-black/60"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex items-center justify-between py-4">
             {/* Logo */}
             <div className="flex items-center group cursor-pointer">
               <img src={Group37Image} alt="REVIZOR Logo" className="h-10" />
             </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-1">
              {navItems.map((item, index) => (
                <div
                  key={index}
                  className="relative group"
                  onMouseEnter={() => item.hasDropdown && setActiveDropdown(index)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <a
                    href={item.href}
                    className="flex items-center px-4 py-2 text-white font-medium hover:bg-black/30 rounded-lg transition-all duration-200 whitespace-nowrap text-sm"
                  >
                    {item.label}
                    {item.hasDropdown && (
                      <ChevronDown className="ml-1 w-4 h-4 transform group-hover:rotate-180 transition-transform duration-300" />
                    )}
                  </a>
                  
                  {item.hasDropdown && activeDropdown === index && (
                    <div className="absolute top-full left-0 mt-2 w-64 bg-[#815438]/90 rounded-lg shadow-2xl overflow-hidden animate-fadeIn">
                      <div className="py-2">
                        <a href="#" className="block px-4 py-3 text-white hover:bg-[#875a3e] hover:text-red-300 transition-colors">
                          Двери входные
                        </a>
                        <a href="#" className="block px-4 py-3 text-white hover:bg-[#875a3e] hover:text-red-300 transition-colors">
                          Двери межкомнатные
                        </a>
                        <a href="#" className="block px-4 py-3 text-white hover:bg-[#875a3e] hover:text-red-300 transition-colors">
                          Фурнитура
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </nav>

             {/* Right Side Actions */}
             <div className="hidden lg:flex items-center space-x-4">
               {/* User Menu */}
               <div className="relative border-l border-white pl-4 user-menu-container">
                 <button 
                   className="p-2 text-white hover:bg-black/30 rounded-full transition-all"
                   onClick={() => setUserMenuOpen(!userMenuOpen)}
                 >
                   <User className="w-5 h-5" />
                 </button>
                 
                 {userMenuOpen && (
                   <div className="absolute top-full right-0 mt-2 w-48 bg-[#815438]/90 rounded-lg shadow-2xl overflow-hidden animate-fadeIn">
                     <div className="py-2">
                       <a 
                         href="#" 
                         className="flex items-center px-4 py-3 text-white hover:bg-[#875a3e] hover:text-red-300 transition-colors"
                         onClick={() => setUserMenuOpen(false)}
                       >
                         <LogOut className="w-4 h-4 mr-3" />
                         Войти
                       </a>
                       <a 
                         href="#" 
                         className="flex items-center px-4 py-3 text-white hover:bg-[#875a3e] hover:text-red-300 transition-colors"
                         onClick={() => setUserMenuOpen(false)}
                       >
                         <User className="w-4 h-4 mr-3" />
                         Регистрация
                       </a>
                     </div>
                   </div>
                 )}
               </div>
               
               <button className="relative p-2 text-white hover:bg-black/30 rounded-full transition-all">
                 <ShoppingCart className="w-5 h-5" />
                 <span className="absolute -top-1 -right-1 bg-white text-red-600 text-xs w-5 h-5 flex items-center justify-center rounded-full font-bold shadow-lg">3</span>
               </button>
             </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-white hover:bg-black hover:bg-opacity-30 rounded-lg transition-all"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="lg:hidden pb-4 animate-slideDown border-t border-white pt-4">
              <div className="flex flex-col space-y-1 mb-4">
                {navItems.map((item, index) => (
                  <a
                    key={index}
                    href={item.href}
                    className="px-4 py-3 text-white hover:bg-black hover:bg-opacity-30 rounded-lg transition-all"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
              
               <div className="space-y-3 border-t border-white pt-4">
                 <div className="flex flex-col space-y-3">
                   <a 
                     href="#" 
                     className="flex items-center justify-center px-4 py-3 text-white hover:bg-black hover:bg-opacity-30 rounded-lg transition-all"
                   >
                     <LogOut className="w-4 h-4 mr-3" />
                     Войти
                   </a>
                   <a 
                     href="#" 
                     className="flex items-center justify-center px-4 py-3 text-white hover:bg-black hover:bg-opacity-30 rounded-lg transition-all"
                   >
                     <User className="w-4 h-4 mr-3" />
                     Регистрация
                   </a>
                 </div>
               </div>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            max-height: 0;
          }
          to {
            opacity: 1;
            max-height: 600px;
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }

        .animate-slideDown {
          animation: slideDown 0.3s ease-out;
        }
      `}</style>
    </header>
  )
}

export default Header
