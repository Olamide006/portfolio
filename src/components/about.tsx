import React from 'react'
import { User, Code2, Rocket, Heart } from 'lucide-react'

function About() {
  const highlights = [
    {
      icon: <Code2 className="text-blue-400" size={24} />,
      title: 'Clean Code',
      description: 'Writing maintainable, well-structured code following best practices',
    },
    {
      icon: <Rocket className="text-blue-400" size={24} />,
      title: 'Fast Learner',
      description: 'Quick to adapt to new technologies and frameworks',
    },
    {
      icon: <Heart className="text-blue-400" size={24} />,
      title: 'User-Focused',
      description: 'Building interfaces that users love to interact with',
    },
  ]

  return (
    <section id="about" className="py-20 px-4 bg-blue-900/10">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex items-center justify-center mb-12">
          <User className="text-blue-400 mr-4" size={36} />
          <h2 className="text-4xl md:text-5xl font-bold">About Me</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div>
            <p className="text-gray-900 text-lg leading-relaxed mb-6">
              I'm a passionate frontend developer with a strong foundation in
              React and TypeScript. I love turning complex problems into simple,
              beautiful, and intuitive designs.
            </p>
            <p className="text-gray-900 text-lg leading-relaxed mb-6">
              When I'm not coding, you'll find me learning new technologies,
              contributing to open source, or exploring the latest trends in web
              development. I believe in continuous learning and improvement.
            </p>
            <p className="text-gray-900 text-lg leading-relaxed">
              I'm currently seeking opportunities where I can contribute to
              meaningful projects and grow as a developer alongside a talented
              team.
            </p>
          </div>

          {/* Highlights */}
          <div className="space-y-6">
            {highlights.map((highlight, index) => (
              <div
                key={index}
                className="bg-slate-800/50 p-6 rounded-lg border border-slate-700 hover:border-blue-500 transition"
              >
                <div className="flex items-start">
                  <div className="mr-4 mt-1">{highlight.icon}</div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2 text-white">
                      {highlight.title}
                    </h3>
                    <p className="text-gray-600">{highlight.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About