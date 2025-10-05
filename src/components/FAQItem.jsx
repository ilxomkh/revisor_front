const FAQItem = ({ question, answer, isOpen, onToggle }) => {
  return (
    <div className="bg-[#f8fcea] border border-gray-200 rounded-lg overflow-hidden duration-300">
      <button
        onClick={onToggle}
        className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-[#edf2dd] transition-colors"
      >
        <span className="font-semibold text-green-900 pr-4 text-sm md:text-base">
          {question}
        </span>
        <svg
          className={`w-5 h-5 text-green-800 transform transition-transform duration-300 flex-shrink-0 ${
            isOpen ? 'rotate-180' : ''
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      
      <div
        className={`overflow-hidden transition-all duration-300 ${
          isOpen ? 'max-h-96' : 'max-h-0'
        }`}
      >
        <div className="px-6 pb-4 text-green-800 text-sm md:text-base leading-relaxed">
          {answer}
        </div>
      </div>
    </div>
  )
}

export default FAQItem

