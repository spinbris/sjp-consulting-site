export default function Skills() {
  const skillCategories = [
    {
      category: 'Programming & Analytics',
      skills: ['Python', 'R', 'SQL', 'Excel/VBA'],
    },
    {
      category: 'Data & Visualization',
      skills: ['Data Analysis', 'Statistical Modeling', 'Dashboard Development', 'Reporting'],
    },
    {
      category: 'Financial Expertise',
      skills: ['Financial Modeling', 'Risk Assessment', 'Project Finance', 'Valuation'],
    },
    {
      category: 'Tools & Platforms',
      skills: ['Gradio', 'Shiny', 'Quarto', 'Git/GitHub'],
    },
  ]

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Technical Skills</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Strong technical capabilities across analytics, programming, and financial modeling
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, index) => (
            <div key={index} className="bg-white p-6 rounded-xl border border-gray-200">
              <h3 className="text-lg font-bold text-blue-900 mb-4">{category.category}</h3>
              <ul className="space-y-2">
                {category.skills.map((skill, skillIndex) => (
                  <li key={skillIndex} className="flex items-start">
                    <span className="text-blue-600 mr-2">•</span>
                    <span className="text-gray-700">{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
