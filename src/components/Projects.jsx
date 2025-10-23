import { motion } from 'framer-motion'
import { ExternalLink, Monitor, Users, Target, TrendingUp } from 'lucide-react'
import { useState } from 'react'
import React from 'react'

const Projects = () => {
  const products = React.useMemo(() => [
    {
      title: "Agbon Style",
      company: "Lifestyle Media Platform",
      period: "2022 - 2023",
      description: "Led the product development and launch of Agbon Style's lifestyle media platform, creating engaging content and digital experiences for lifestyle enthusiasts.",
      technologies: ["Content Management", "Media Platform", "Social Media Integration", "Content Strategy", "User Experience"],
      achievements: [
        "Drafted comprehensive Product requirement document",
        "Created detailed site roadmap and managed product teams",
        "Facilitated weekly stand-up meetings and sprint planning",
        "Successfully launched the website with 50%+ social media conversion rate"
      ],
      impact: "Converted more than 50% of social media followers to daily website users",
      url: "https://www.agbonstyle.com"
    },
    {
      title: "CIL Academy",
      company: "EdTech Learning Platform",
      period: "2023 - Present",
      description: "Managing and optimizing the EdTech Learning Management System and ecosystem for CIL academy to ensure agile product increment is achieved.",
      technologies: ["EdTech", "LMS", "Agile", "Scrum", "Stakeholder Management", "Product Roadmapping"],
      achievements: [
        "Managed cross-functional teams across multiple projects/products",
        "Organized scrum events and facilitated daily stand-ups",
        "Compiled and analyzed weekly reports across multiple products",
        "Ensured Product artifacts are up to date (PRD, Project Charter, Delivery roadmap)"
      ],
      impact: "Improved learning outcomes and user engagement through systematic product management",
      url: "https://cil.academy/"
    },
    {
      title: "Cecure Intelligence Academy",
      company: "Security Training Platform",
      period: "2023 - Present",
      description: "Product management for Cecure Intelligence's comprehensive security training and certification platform.",
      technologies: ["Security Training", "Certification", "LMS", "Product Strategy", "User Experience"],
      achievements: [
        "Developed product roadmap for security training modules",
        "Managed stakeholder relationships with security experts",
        "Implemented user feedback loops for course improvements",
        "Coordinated cross-functional teams for platform enhancements"
      ],
      impact: "Enhanced security training delivery and certification processes",
      url: "https://cecureintel.com/cil-academy"
    },
    {
      title: "Ask Betty",
      company: "AI Gift Recommendation E-commerce Platform",
      period: "2023 - Present",
      description: "Product management for Ask Betty, an innovative AI-powered gift recommendation platform that provides personalized gift suggestions through affiliate e-commerce partnerships.",
      technologies: ["AI/ML", "E-commerce", "Affiliate Marketing", "Recommendation Engine", "Product Strategy", "User Experience"],
      achievements: [
        "Defined product requirements for AI-powered gift recommendations",
        "Managed affiliate e-commerce integrations and partnerships",
        "Coordinated with AI/ML teams for recommendation algorithm development",
        "Implemented user feedback systems for personalized gift suggestions"
      ],
      impact: "Delivered personalized gift recommendations with high conversion rates",
      url: "https://ask-betty.com/"
    },
    {
      title: "Cecure Stream",
      company: "Video Conferencing Platform",
      period: "2023 - Present",
      description: "Product management for Cecure Stream, a comprehensive video conferencing platform offering secure and reliable communication solutions.",
      technologies: ["Video Conferencing", "Real-time Communication", "WebRTC", "Product Strategy", "User Analytics"],
      achievements: [
        "Developed product strategy for video conferencing capabilities",
        "Managed technical requirements for real-time video processing",
        "Implemented user analytics and engagement tracking",
        "Coordinated with engineering teams for platform optimization"
      ],
      impact: "Improved video conferencing performance and user engagement metrics",
      url: "https://cecurestream.com/"
    },
    {
      title: "Cecure Stream Events Platform",
      company: "Event Management System",
      period: "2023 - Present",
      description: "Product management for a comprehensive event management platform enabling seamless event planning and execution.",
      technologies: ["Event Management", "Ticketing", "User Management", "Product Strategy", "Mobile Integration"],
      achievements: [
        "Designed user experience for event creation and management",
        "Managed integration requirements for payment processing",
        "Implemented user feedback systems for platform improvements",
        "Coordinated with design and engineering teams for feature delivery"
      ],
      impact: "Streamlined event management processes and improved user satisfaction",
      url: "https://events.cecurestream.com/"
    }
  ], [])

  // Optimized Responsive Iframe Component with fallback
  const ResponsiveIframe = React.memo(({ src, title }) => {
    // Get backup image based on URL
    const getBackupImage = (url) => {
      if (url.includes('cil.academy')) return '/cil-academy-lms.png'
      if (url.includes('ask-betty')) return '/ask-betty.png'
      if (url.includes('events.cecurestream')) return '/cello.png'
      return null
    }

    const backupImage = getBackupImage(src)

    // For sites with known iframe issues, show backup image directly
    if (backupImage) {
      return (
        <div className="relative w-full rounded-lg shadow-lg overflow-hidden" style={{ paddingBottom: '56.25%' }}>
          <img
            src={backupImage}
            alt={`${title} preview`}
            className="absolute inset-0 w-full h-full object-cover"
            loading="lazy"
          />
        </div>
      )
    }

    // For other sites, try iframe with fallback
    const [iframeError, setIframeError] = useState(false)
    const [isLoading, setIsLoading] = useState(true)
    
    const handleIframeError = React.useCallback(() => {
      setIframeError(true)
      setIsLoading(false)
    }, [])

    const handleIframeLoad = React.useCallback(() => {
      setIsLoading(false)
    }, [])

    if (iframeError) {
      return (
        <div className="relative w-full rounded-lg shadow-lg overflow-hidden" style={{ paddingBottom: '56.25%' }}>
          <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-gray-100 flex flex-col items-center justify-center p-8 text-center">
            <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mb-4">
              <Monitor className="w-10 h-10 text-primary-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">Live Preview Unavailable</h3>
            <p className="text-gray-500 mb-6 max-w-md">
              This site cannot be embedded due to security restrictions.
            </p>
          </div>
        </div>
      )
    }

    return (
      <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
        {isLoading && (
          <div className="absolute inset-0 bg-gray-100 rounded-lg flex items-center justify-center">
            <div className="flex flex-col items-center">
              <div className="w-8 h-8 border-2 border-primary-600 border-t-transparent rounded-full animate-spin mb-2"></div>
              <p className="text-gray-500 text-sm">Loading preview...</p>
            </div>
          </div>
        )}
        <iframe
          src={src}
          title={title}
          className="absolute top-0 left-0 w-full h-full border-0 rounded-lg shadow-lg"
          loading="lazy"
          sandbox="allow-same-origin allow-scripts allow-popups allow-forms allow-top-navigation"
          allowFullScreen
          onError={handleIframeError}
          onLoad={handleIframeLoad}
        />
      </div>
    )
  })

  return (
    <section id="projects" className="section-padding bg-gray-50">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Products <span className="gradient-text">Managed</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A showcase of products I've built and managed throughout my career, demonstrating expertise in 
            product strategy, user experience, and cross-functional team leadership.
          </p>
        </motion.div>

        <div className="space-y-12">
          {products.map((product, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="card p-8"
            >
              {/* Product Header */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-3xl font-bold text-gray-900 mb-2">
                      {product.title}
                    </h3>
                    <div className="text-primary-600 font-medium text-lg mb-1">
                      {product.company}
                    </div>
                    <div className="text-gray-500">
                      {product.period}
                    </div>
                  </div>
                  <motion.a
                    href={product.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="btn-outline flex items-center gap-2"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Visit Site
                  </motion.a>
                </div>

                <p className="text-gray-600 text-lg leading-relaxed mb-6">
                  {product.description}
                </p>
              </div>

              {/* Product Iframe */}
              <div className="mb-8">
                <div className="flex items-center gap-2 mb-4">
                  <Monitor className="w-5 h-5 text-primary-600" />
                  <span className="font-semibold text-gray-900">Live Product Preview</span>
                </div>
                <ResponsiveIframe src={product.url} title={product.title} />
              </div>

              <div className="grid lg:grid-cols-2 gap-8">
                {/* Technologies & Impact */}
                <div>
                  {/* Technologies */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                      <Target className="w-4 h-4 text-primary-600" />
                      Technologies & Skills:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {product.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-3 py-1 bg-primary-100 text-primary-700 text-sm rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Impact */}
                  <div className="bg-gradient-to-r from-primary-50 to-secondary-50 p-4 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <TrendingUp className="w-4 h-4 text-primary-600" />
                      <span className="font-semibold text-gray-900">Impact</span>
                    </div>
                    <p className="text-sm text-gray-700">{product.impact}</p>
                  </div>
                </div>

                {/* Achievements */}
                <div>
                  <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <Users className="w-5 h-5 text-primary-600" />
                    Key Achievements
                  </h4>
                  
                  <div className="space-y-3">
                    {product.achievements.map((achievement, achievementIndex) => (
                      <div key={achievementIndex} className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-primary-600 rounded-full mt-2 flex-shrink-0"></div>
                        <p className="text-gray-700">{achievement}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Project Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 bg-white rounded-2xl p-8 shadow-lg"
        >
          <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Project <span className="gradient-text">Statistics</span>
          </h3>
          
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <Users className="w-8 h-8" />, number: "6", label: "Products Managed" },
              { icon: <Target className="w-8 h-8" />, number: "100%", label: "Product Success Rate" },
              { icon: <TrendingUp className="w-8 h-8" />, number: "50%+", label: "Average User Growth" },
              { icon: <ExternalLink className="w-8 h-8" />, number: "6", label: "Live Products" }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 mx-auto mb-4">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold gradient-text mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects
