const Navigation = ({ className = '', mobile = false }) => {
  const navItems = [
    { label: 'Продукция', href: '#products' },
    { label: 'О компании', href: '#about' },
    { label: 'Сервис', href: '#service' },
    { label: 'Нестандартные размеры', href: '#custom' },
    { label: 'Локации магазинов', href: '#stores' },
    { label: 'Сотрудничество', href: '#partnership' },
  ]

  const baseClasses = mobile 
    ? 'block py-3 px-4 text-white hover:bg-red-700 rounded transition-colors'
    : 'text-sm text-white hover:text-gray-200 transition-colors whitespace-nowrap py-6'

  return (
    <nav className={className}>
      {navItems.map((item) => (
        <a
          key={item.label}
          href={item.href}
          className={baseClasses}
        >
          {item.label}
        </a>
      ))}
    </nav>
  )
}

export default Navigation

