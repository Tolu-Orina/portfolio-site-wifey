import { motion } from 'framer-motion'
import { ExternalLink, Github, Users, Target, TrendingUp } from 'lucide-react'

const Projects = () => {
  const projects = [
    {
      title: "CIL Academy Learning Management System",
      company: "Cecure Intelligence Limited",
      period: "2023 - Present",
      description: "Managing and optimizing the Learning Management System and ecosystem for CIL academy to ensure agile product increment is achieved.",
      technologies: ["LMS", "Agile", "Scrum", "Stakeholder Management", "Product Roadmapping"],
      achievements: [
        "Managed cross-functional teams across multiple projects/products",
        "Organized scrum events and facilitated daily stand-ups",
        "Compiled and analyzed weekly reports across multiple products",
        "Ensured Product artifacts are up to date (PRD, Project Charter, Delivery roadmap)"
      ],
      impact: "Improved learning outcomes and user engagement through systematic product management"
    },
    {
      title: "Agbonstyle Website Launch",
      company: "Agbon Style",
      period: "2022 - 2023",
      description: "Led the complete product development and launch of the Agbonstyle website, managing collaboration with cross-functional teams.",
      technologies: ["Product Strategy", "User Research", "Web Development", "Social Media Integration", "A/B Testing"],
      achievements: [
        "Drafted comprehensive Product requirement document",
        "Created detailed site roadmap and managed product teams",
        "Facilitated weekly stand-up meetings and sprint planning",
        "Successfully launched the website with 50%+ social media conversion rate"
      ],
      impact: "Converted more than 50% of social media followers to daily website users"
    },
    {
      title: "Women Techster Fellowship Project",
      company: "Tech4Dev",
      period: "2023",
      description: "Led the final project for Women Techster Fellowship, demonstrating leadership and project management skills in a collaborative environment.",
      technologies: ["Project Management", "Product Ideation", "Team Leadership", "Documentation", "Reporting"],
      achievements: [
        "Facilitated brainstorming sessions for product ideation",
        "Drafted Product requirement document and project charter",
        "Managed collaboration with project team members",
        "Facilitated daily stand-ups and compiled weekly reports"
      ],
      impact: "Successfully delivered project on time with high stakeholder satisfaction"
    },
    {
      title: "Brand With Your Phone Community",
      company: "Naturals by Sparkle",
      period: "2021",
      description: "Created and managed a comprehensive brand management community, coaching small business owners and organizing training programs.",
      technologies: ["Brand Management", "Social Media", "Content Creation", "Community Building", "Training"],
      achievements: [
        "Organized online trainings with over 150 students in attendance",
        "Coached over 50+ small business owners on brand aesthetics",
        "Designed 20+ logos, flyers and brand identity starter packs",
        "Published community handbook for small business owners"
      ],
      impact: "Empowered 150+ entrepreneurs with brand management skills"
    },
    {
      title: "Customer Relationship Management System",
      company: "Naturals by Sparkle",
      period: "2019 - 2022",
      description: "Developed and managed customer relationship strategies, growing a steady base of returning customers through personalized engagement.",
      technologies: ["CRM", "Customer Analytics", "Social Media Management", "Content Strategy", "Data Analysis"],
      achievements: [
        "Grew a steady base of over 50 returning customers",
        "Managed daily content creation for social media",
        "Implemented product management from ideation to sale conversion",
        "Created engaging content and copies for social media"
      ],
      impact: "Built a loyal customer base with 100% retention rate"
    }
  ]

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
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A showcase of key projects and initiatives that demonstrate my expertise in product management, 
            team leadership, and digital transformation.
          </p>
        </motion.div>

        <div className="space-y-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="card p-8"
            >
              <div className="grid lg:grid-cols-3 gap-8">
                {/* Project Header */}
                <div className="lg:col-span-1">
                  <div className="mb-4">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                      {project.title}
                    </h3>
                    <div className="text-primary-600 font-medium mb-1">
                      {project.company}
                    </div>
                    <div className="text-gray-500 text-sm">
                      {project.period}
                    </div>
                  </div>

                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3">Technologies & Skills:</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, techIndex) => (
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
                    <p className="text-sm text-gray-700">{project.impact}</p>
                  </div>
                </div>

                {/* Achievements */}
                <div className="lg:col-span-2">
                  <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <Target className="w-5 h-5 text-primary-600" />
                    Key Achievements
                  </h4>
                  
                  <div className="space-y-3">
                    {project.achievements.map((achievement, achievementIndex) => (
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
              { icon: <Users className="w-8 h-8" />, number: "5+", label: "Major Projects Led" },
              { icon: <Target className="w-8 h-8" />, number: "100%", label: "Project Success Rate" },
              { icon: <TrendingUp className="w-8 h-8" />, number: "50%+", label: "Average Improvement" },
              { icon: <Users className="w-8 h-8" />, number: "200+", label: "Team Members Managed" }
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
