import React from 'react'
import { Heart } from 'lucide-react'

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-slate-900 border-t border-slate-800 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          {/* Copyright */}
          <p className="text-gray-400 text-center md:text-left mb-4 md:mb-0">
            © {currentYear} Your Name. All rights reserved.
          </p>

          {/* Built with */}
          <p className="text-gray-400 flex items-center">
            Built with <Heart size={16} className="text-red-500 mx-2" /> using React & TypeScript
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer