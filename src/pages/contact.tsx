import { useState } from 'react'
import { Mail, Github, Linkedin, Send, Phone } from 'lucide-react'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()
  // 1. set status to 'sending'
  setStatus("sending")

  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        access_key: import.meta.env.VITE_WEB3FORMS_KEY,
          ...formData
     
      }),
    })
    const data = await response.json()

    if (data.success) {
     setStatus("success")
     setFormData({ name: '', email: '', message: '' })
    } else {
      setStatus("error")
    }
  } catch {
   setStatus("error")
  }
}

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <section id="contact" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex items-center justify-center mb-12">
          <Mail className="text-blue-400 mr-4" size={36} />
          <h2 className="text-4xl md:text-5xl font-bold text-black">Get In Touch</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <h3 className="text-2xl font-bold text-black mb-6">
              Let's work together
            </h3>
            <p className="text-black text-lg mb-8">
              I'm currently looking for new opportunities. Whether you have a
              question or just want to say hi, feel free to reach out!
            </p>

            <div className="space-y-6">
              <div className="flex items-start">
                <Mail className="text-blue-400 mr-4 mt-1 shrink-0" size={24} />
                <div>
                  <h4 className="text-black font-semibold mb-1">Email</h4>
                  <a
                    href="mailto:olamidebabatunde068@gmail.com"
                    className="text-black hover:text-blue-400 transition"
                  >
                  olamidebabatunde068@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start">
                <Phone className="text-blue-400 mr-4 mt-1 shrink-0" size={24} />
                <div>
                  <h4 className="text-black font-semibold mb-1">Phone</h4>
                    <a
                    href="tel:+234 7086945572"
                    className="text-black hover:text-blue-400 transition"
                  >
                    +234 7086945572
                  </a>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-6 mt-8">
                <a
                href="https://github.com/yourusername"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-slate-800 p-4 rounded-full hover:bg-blue-600 transition transform hover:scale-110"
                aria-label="GitHub"
              >
                <Github size={24} className="text-white" />
              </a>
                <a
                href="https://www.linkedin.com/in/olamide-babatunde-3207ab245/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-slate-800 p-4 rounded-full hover:bg-blue-600 transition transform hover:scale-110"
                aria-label="LinkedIn"
              >
                <Linkedin size={24} className="text-white" />
              </a>
                <a
                href="mailto:olamidebabatunde068@gmail.com"
                className="bg-slate-800 p-4 rounded-full hover:bg-blue-600 transition transform hover:scale-110"
                aria-label="Email"
              >
                <Mail size={24} className="text-white" />
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-blue-900/10 p-8 rounded-lg border border-slate-700">
            <form onSubmit={handleSubmit}>
              <div className="mb-6">
                <label
                  htmlFor="name"
                  className="block text-black font-medium mb-2"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-slate-700 text-white px-4 py-3 rounded-lg border border-slate-600 focus:border-blue-500 focus:outline-none transition placeholder-gray-400"
                  placeholder="Your name"
                />
              </div>

              <div className="mb-6">
                <label
                  htmlFor="email"
                  className="block text-black font-medium mb-2"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-slate-700 text-white px-4 py-3 rounded-lg border border-slate-600 focus:border-blue-500 focus:outline-none transition placeholder-gray-400"
                  placeholder="your.email@example.com"
                />
              </div>

              <div className="mb-6">
                <label
                  htmlFor="message"
                  className="block text-black font-medium mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full bg-slate-700 text-white px-4 py-3 rounded-lg border border-slate-600 focus:border-blue-500 focus:outline-none transition resize-none placeholder-gray-400"
                  placeholder="Your message..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-lg font-semibold transition flex items-center justify-center shadow-lg hover:shadow-blue-500/50"
                disabled= { status ==='sending' }

              >
                <Send size={20} className="mr-2" disabled:opacity-60/>
              {status === 'sending' ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact