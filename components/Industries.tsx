export default function Industries() {
  const industries = [
    {
      name: 'Transport & Logistics',
      description: 'Extensive experience with Kelsian Group and transport sector analytics',
      icon: '🚌',
    },
    {
      name: 'Banking & Finance',
      description: 'Deep background in banking operations, risk management, and financial services',
      icon: '🏦',
    },
    {
      name: 'Infrastructure & Project Finance',
      description: 'Specialized expertise in infrastructure projects and capital investment analysis',
      icon: '🏗️',
    },
  ]

  return (
    <section id="industries" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Industry Experience</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We operate across all industry sectors with particularly strong expertise in
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {industries.map((industry, index) => (
            <div
              key={index}
              className="text-center p-8 bg-gradient-to-br from-blue-50 to-white rounded-xl border border-gray-200"
            >
              <div className="text-5xl mb-4">{industry.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{industry.name}</h3>
              <p className="text-gray-600">{industry.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
