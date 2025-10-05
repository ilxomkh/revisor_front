const ContactsSection = () => {
  return (
    <section id="contacts" className="py-4 md:py-6 bg-[#fdfff5]">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-green-900 mb-2">
            Контакты
          </h2>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Map */}
          <div className="bg-gray-200 rounded-lg overflow-hidden h-[400px] md:h-[500px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d11585.3!2d69.3296!3d41.2373!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38ae8c40f0a9e3b1%3A0x0!2zNDEuMjM3Myw2OS4zMjk2!5e0!3m2!1sru!2s!4v1696500000000!5m2!1sru!2s"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Куйлюк, Ташкент"
            ></iframe>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col justify-center space-y-6">
            <div>
              <h3 className="text-xl md:text-2xl font-bold text-green-900 mb-4">
                г. Ташкент, Бектемирский район
              </h3>
              <div className="space-y-3 text-green-800">
                <p className="text-sm md:text-base">
                  <span className="font-semibold">Бизнес: </span>
                  "Kubanec" магазин Kuxaxrk улица 28
                </p>
                <p className="text-sm md:text-base">
                  <span className="font-semibold">Время работы:</span>
                </p>
                <p className="text-sm md:text-base">Пн: +742 8 ЗО 20: 16:00</p>
                <p className="text-sm md:text-base">Ср: +742 8 ЗО 20: 16:00</p>
              </div>
            </div>

            <div className="space-y-3">
              <a
                href="tel:+998908310"
                className="flex items-center gap-3 text-green-800 hover:text-green-900 transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                <span className="font-semibold text-lg">+998 908 8310</span>
              </a>

              <a
                href="mailto:info@revizor.uz"
                className="flex items-center gap-3 text-green-800 hover:text-green-900 transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                </svg>
                <span>info@revizor.uz</span>
              </a>

              <a
                href="#"
                className="flex items-center gap-3 text-green-800 hover:text-green-900 transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span>
                  г. Ташкент, Бектемирский район, улица "Kubanec" магазин 28
                </span>
              </a>
            </div>

            <button className="bg-gradient-to-r from-green-900 to-green-800 text-[#fdfff5] font-semibold py-3 px-8 rounded-lg transition-colors duration-300 w-full md:w-auto">
              Позвонить
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactsSection;
