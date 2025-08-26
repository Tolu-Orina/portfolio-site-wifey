import { motion } from 'framer-motion'
import { Heart, ArrowUp } from 'lucide-react'

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container-custom section-padding">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold gradient-text mb-4">
              Blessing Ojugbeli
            </h3>
            <p className="text-gray-300 mb-4">
              Experienced Product Manager & Portfolio Manager passionate about managing people, 
              products, and enhancing user experiences.
            </p>
            <div className="flex gap-4">
              <a 
                href="mailto:blessynojugbeli@gmail.com"
                className="text-gray-300 hover:text-primary-400 transition-colors"
              >
                Email
              </a>
              <a 
                href="tel:+2349056699848"
                className="text-gray-300 hover:text-primary-400 transition-colors"
              >
                Phone
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { name: 'About', href: '#about' },
                { name: 'Experience', href: '#experience' },
                { name: 'Skills', href: '#skills' },
                { name: 'Projects', href: '#projects' },
                { name: 'Contact', href: '#contact' }
              ].map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href}
                    className="text-gray-300 hover:text-primary-400 transition-colors"
                    onClick={(e) => {
                      e.preventDefault()
                      document.getElementById(link.href.substring(1)).scrollIntoView({ behavior: 'smooth' })
                    }}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              <li className="text-gray-300">Product Management</li>
              <li className="text-gray-300">Project Leadership</li>
              <li className="text-gray-300">Agile Consulting</li>
              <li className="text-gray-300">Digital Transformation</li>
              <li className="text-gray-300">Brand Management</li>
            </ul>
          </div>
        </div>

        {/* Bottom section */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-gray-300 text-sm">
              © {new Date().getFullYear()} Blessing Ojugbeli. All rights reserved.
            </div>
            
            <div className="flex items-center gap-2 text-gray-300 text-sm">
              Made with 
              <Heart className="w-4 h-4 text-red-500" />
              using React & Tailwind CSS
            </div>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={scrollToTop}
              className="w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center hover:bg-primary-700 transition-colors"
            >
              <ArrowUp className="w-5 h-5" />
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
