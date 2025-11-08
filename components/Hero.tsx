export default function Hero() {
  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 to-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Business Analytics Specialists
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
            SJP Consulting is a boutique Australian consulting firm leveraging expertise in 
            Banking, Risk Management, Data Analytics, and Project Finance to help clients 
            better understand their businesses and projects.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#services"
              className="px-8 py-3 bg-blue-900 text-white rounded-lg hover:bg-blue-800 transition-colors font-semibold"
            >
              View Services
            </a>
            <a
              href="#contact"
              className="px-8 py-3 border-2 border-blue-900 text-blue-900 rounded-lg hover:bg-blue-50 transition-colors font-semibold"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
