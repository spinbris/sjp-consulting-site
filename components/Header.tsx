export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <span className="text-2xl font-bold text-blue-900">SJP Consulting</span>
          </div>
          <nav className="hidden md:flex space-x-8">
            <a href="#services" className="text-gray-700 hover:text-blue-900 transition-colors">
              Services
            </a>
            <a href="#skills" className="text-gray-700 hover:text-blue-900 transition-colors">
              Skills
            </a>
            <a href="#industries" className="text-gray-700 hover:text-blue-900 transition-colors">
              Industries
            </a>
            <a href="#contact" className="text-gray-700 hover:text-blue-900 transition-colors">
              Contact
            </a>
          </nav>
        </div>
      </div>
    </header>
  )
}
