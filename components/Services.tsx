export default function Services() {
  const services = [
    {
      title: 'Data Analytics',
      description: 'Advanced analytics solutions leveraging Python, R, and modern data science techniques to extract actionable insights from your business data.',
      icon: '📊',
    },
    {
      title: 'Risk Management',
      description: 'Comprehensive risk assessment and management strategies drawing from extensive banking and financial services experience.',
      icon: '🛡️',
    },
    {
      title: 'Project Finance',
      description: 'Expert financial modeling and analysis for infrastructure and capital projects, ensuring sound investment decisions.',
      icon: '💼',
    },
  ]

  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We provide specialized consulting services across multiple domains
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="p-8 border border-gray-200 rounded-xl hover:shadow-lg transition-shadow bg-white"
            >
              <div className="text-5xl mb-4">{service.icon}</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
