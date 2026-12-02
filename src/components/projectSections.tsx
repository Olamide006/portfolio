import React from 'react'
import { Link } from 'react-router-dom'
import { ExternalLink, Github, Folder, ArrowRight } from 'lucide-react'
import { projectsData } from '../data/projectData'

function ProjectsSection() {
  return (
    <section id="projects" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex items-center justify-center mb-12">
          <Folder className="text-blue-400 mr-4" size={36} />
          <h2 className="text-4xl md:text-5xl font-bold">Featured Projects</h2>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projectsData.map((project) => (
            <div
              key={project.id}
              className="bg-blue-900/10 rounded-lg hover:border-blue-500 transition group overflow-hidden flex flex-col"
            >
              {/* Project Image Placeholder - MUCH LIGHTER */}
              <div className="h-48 bg-gradient-to-br from-blue-400 to-purple-400 flex items-center justify-center relative">
                <div className="absolute inset-0 bg-slate-900/20"></div>
                <Folder size={64} className="text-white relative z-10" />
              </div>

              {/* Project Content */}
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl font-bold text-black mb-2 group-hover:text-blue-900 transition">
                  {project.title}
                </h3>
                <p className="text-black mb-4 line-clamp-2 flex-1">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.slice(0, 3).map((tech, index) => (
                    <span
                      key={index}
                      className="bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 3 && (
                    <span className="bg-slate-700 text-gray-300 px-3 py-1 rounded-full text-xs font-medium">
                      +{project.technologies.length - 3}
                    </span>
                  )}
                </div>

                {/* Links */}
                <div className="flex gap-4 items-center mt-auto">
                  
                  <a  href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="text-gray-800 hover:text-blue-400 transition flex items-center text-sm font-medium"
                  >
                    <Github size={16} className="mr-1" />
                    Code
                  </a>
                  
                   <a href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="text-gray-800 hover:text-blue-400 transition flex items-center text-sm font-medium"
                  >
                    <ExternalLink size={16} className="mr-1" />
                    Demo
                  </a>
                  <Link
                    to={`/projects/${project.id}`}
                    className="ml-auto text-blue-400 hover:text-blue-300 transition flex items-center text-sm font-semibold group-hover:translate-x-1 duration-200"
                  >
                    Details
                    <ArrowRight size={16} className="ml-1" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Projects Button (Optional) */}
        <div className="text-center mt-12">
          <p className="text-gray-400">
            Want to see more? Check out my{' '}
            
             <a href="https://github.com/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:text-blue-300 transition font-semibold"
            >
              GitHub profile
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}

export default ProjectsSection