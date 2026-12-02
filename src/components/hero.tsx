import React from 'react'
import { Github, Linkedin, Mail, ChevronDown } from 'lucide-react'

function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.querySelector(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-4 pt-16"
    >
      <div className="max-w-4xl mx-auto text-center">
        {/* Profile Image Placeholder */}
        <div className="mb-8">
          <div className="w-32 h-32 bg-linear-to-br from-blue-500 to-purple-600 rounded-full mx-auto flex items-center justify-center text-4xl font-bold text-white">
            OB
          </div>
        </div>

        {/* Main Heading */}
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          Hi, I'm{' '}
          <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-400 to-purple-600">
            Olamide Babatunde
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-gray-400 mb-4">
          Frontend Developer
        </p>
        <p className="text-lg text-gray-500 mb-8 max-w-2xl mx-auto">
          I build responsive, user-friendly web applications with React and
          TypeScript. Passionate about clean code and great user experiences.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <button
            onClick={() => scrollToSection('#projects')}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition transform hover:scale-105"
          >
            View My Work
          </button>
          <button
            onClick={() => scrollToSection('#contact')}
            className="border-2 border-blue-600 text-blue-400 hover:bg-blue-600/10 px-8 py-3 rounded-lg font-semibold transition"
          >
            Get In Touch
          </button>
        </div>

        {/* Social Links */}
        <div className="flex justify-center gap-6 mb-12">
          
          <a  href="https://github.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-blue-400 transition transform hover:scale-110"
          >
            <Github size={28} />
          </a>
          
          <a  href="https://linkedin.com/in/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-blue-400 transition transform hover:scale-110"
          >
            <Linkedin size={28} />
          </a>
          
            <a href="mailto:your.email@example.com"
            className="text-gray-400 hover:text-blue-400 transition transform hover:scale-110"
          >
            <Mail size={28} />
          </a>
        </div>

        {/* Scroll Indicator */}
        <button
          onClick={() => scrollToSection('#about')}
          className="text-gray-400 hover:text-blue-400 transition animate-bounce"
        >
          <ChevronDown size={32} />
        </button>
      </div>
    </section>
  )
}

export default Hero