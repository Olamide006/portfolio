import React, { useEffect } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import { ArrowLeft, Github, ExternalLink, CheckCircle } from 'lucide-react'
import { projectsData } from '../data/projectData'
import Navbar from '../components/navbar'
import Footer from '../components/footer'

function ProjectDetail() {
  const { projectId } = useParams<{ projectId: string }>()
  const project = projectsData.find((p) => p.id === projectId)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  // If project not found, redirect to home
  if (!project) {
    return <Navigate to="/" replace />
  }

  return (
    <div className="bg-slate-900 min-h-screen">
      <Navbar />

      <main className="pt-24 pb-20 px-4">
        <div className="max-w-5xl mx-auto">
          {/* Back Button */}
          <Link
            to="/#projects"
            className="inline-flex items-center text-blue-400 hover:text-blue-300 transition mb-8 group"
          >
            <ArrowLeft size={20} className="mr-2 group-hover:-translate-x-1 transition" />
            Back to Projects
          </Link>

          {/* Project Header */}
          <div className="mb-12">
            <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                  {project.title}
                </h1>
                <p className="text-xl text-gray-400">{project.description}</p>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-slate-800 hover:bg-slate-700 text-white py-3 px-6 rounded-lg flex items-center transition font-semibold border border-slate-700"
                >
                  <Github size={20} className="mr-2" />
                  View Code
                </a>
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-lg flex items-center transition font-semibold"
                >
                  <ExternalLink size={20} className="mr-2" />
                  Live Demo
                </a>
              </div>
            </div>

            {/* Technologies */}
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech, index) => (
                <span
                  key={index}
                  className="bg-blue-500/20 text-blue-300 px-4 py-2 rounded-full text-sm font-medium border border-blue-500/30"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Project Image/Preview */}
          <div className="mb-12 rounded-xl overflow-hidden border border-slate-700">
            <div className="h-96 bg-linear-to-br from-blue-600 to-purple-600 flex items-center justify-center">
              <div className="text-center text-white">
                <ExternalLink size={64} className="mx-auto mb-4 opacity-50" />
                <p className="text-xl">Project Preview</p>
             <img src={project.image} alt="" />
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="md:col-span-2 space-y-8">
              {/* Overview */}
              <div>
                <h2 className="text-2xl font-bold text-white mb-4">Overview</h2>
                <p className="text-gray-300 text-lg leading-relaxed">
                  {project.longDescription}
                </p>
              </div>

              {/* Key Features */}
              <div>
                <h2 className="text-2xl font-bold text-white mb-4">Key Features</h2>
                <div className="space-y-3">
                  {project.features.map((feature, index) => (
                    <div key={index} className="flex items-start">
                      <CheckCircle className="text-blue-400 mr-3 mt-1 shrink-0" size={20} />
                      <p className="text-gray-300">{feature}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technical Highlights */}
              <div>
                <h2 className="text-2xl font-bold text-white mb-4">
                  Technical Highlights
                </h2>
                <div className="bg-slate-800/50 p-6 rounded-lg border border-slate-700">
                  <ul className="space-y-3 text-gray-300">
                    <li className="flex items-start">
                      <span className="text-blue-400 mr-3">▹</span>
                      <span>
                        <strong className="text-white">TypeScript:</strong> Full type safety
                        throughout the application for better maintainability
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-400 mr-3">▹</span>
                      <span>
                        <strong className="text-white">Component Architecture:</strong>{' '}
                        Modular, reusable components following React best practices
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-400 mr-3">▹</span>
                      <span>
                        <strong className="text-white">Performance:</strong> Optimized with
                        React hooks and memoization techniques
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-400 mr-3">▹</span>
                      <span>
                        <strong className="text-white">Responsive Design:</strong> Mobile-first
                        approach with Tailwind CSS
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Project Info */}
              <div className="bg-slate-800/50 p-6 rounded-lg border border-slate-700">
                <h3 className="text-xl font-bold text-white mb-4">Project Info</h3>
                <div className="space-y-3 text-gray-300">
                  <div>
                    <p className="text-gray-500 text-sm mb-1">Category</p>
                    <p className="text-white font-medium capitalize">
                      {project.category.replace('-', ' ')}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm mb-1">Technologies</p>
                    <p className="text-white font-medium">{project.technologies.length}</p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm mb-1">Status</p>
                    <span className="inline-block bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm font-medium">
                      Completed
                    </span>
                  </div>
                </div>
              </div>

              {/* Quick Links */}
              <div className="bg-slate-800/50 p-6 rounded-lg border border-slate-700">
                <h3 className="text-xl font-bold text-white mb-4">Quick Links</h3>
                <div className="space-y-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center text-gray-300 hover:text-blue-400 transition"
                  >
                    <Github size={18} className="mr-2" />
                    Source Code
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center text-gray-300 hover:text-blue-400 transition"
                  >
                    <ExternalLink size={18} className="mr-2" />
                    Live Demo
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Other Projects */}
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-white mb-6">Other Projects</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {projectsData
                .filter((p) => p.id !== project.id)
                .slice(0, 2)
                .map((otherProject) => (
                  <Link
                    key={otherProject.id}
                    to={`/projects/${otherProject.id}`}
                    className="bg-slate-800/50 p-6 rounded-lg border border-slate-700 hover:border-blue-500 transition group"
                  >
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition">
                      {otherProject.title}
                    </h3>
                    <p className="text-gray-400 mb-4">{otherProject.description}</p>
                    <div className="flex items-center text-blue-400 group-hover:text-blue-300 transition">
                      View Project
                      <ArrowLeft size={16} className="ml-2 rotate-180" />
                    </div>
                  </Link>
                ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default ProjectDetail