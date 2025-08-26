import { motion } from 'framer-motion'
import { Calendar, MapPin, Building } from 'lucide-react'

const Experience = () => {
  const experiences = [
    {
      title: "Product Manager",
      company: "Cecure Intelligence Limited",
      location: "Lagos, Nigeria",
      period: "March 2023 - Present",
      description: "Managing the Learning management system and ecosystem for CIL academy to ensure agile product increment is achieved.",
      achievements: [
        "Managing cross-functional teams across multiple projects/products",
        "Preparing and ensuring Product artifacts are up to date (PRD, Project Charter, Delivery roadmap)",
        "Organizing scrum events across multiple products/projects",
        "Stakeholder Management across multiple products/projects",
        "Compiling and analysis of weekly reports across multiple products and projects"
      ]
    },
    {
      title: "Product Manager",
      company: "Agbon Style",
      location: "Lagos, Nigeria",
      period: "November 2022 - February 2023",
      description: "Led product development for the Agbonstyle website and managed collaboration with cross-functional teams.",
      achievements: [
        "Drafted Product requirement document for the website",
        "Created site roadmap and managed collaboration with product teams",
        "Facilitated weekly stand-up meetings and sprint planning",
        "Successfully launched the Agbonstyle website",
        "Converted more than 50% of social media followers to daily website users"
      ]
    },
    {
      title: "Project Lead",
      company: "Women Techster Fellowship Final Project",
      location: "Remote",
      period: "February 2023",
      description: "Led the final project for Women Techster Fellowship, demonstrating leadership and project management skills.",
      achievements: [
        "Facilitated brainstorming sessions for product ideation",
        "Drafted Product requirement document, project charter and work breakdown structure",
        "Managed collaboration with members of the project team",
        "Facilitated daily stand-ups and compiled weekly reports"
      ]
    },
    {
      title: "Brand Manager/Content Creator",
      company: "Naturals by Sparkle",
      location: "Lagos, Nigeria",
      period: "2019 - 2022",
      description: "Managed brand identity and content creation, growing a steady customer base and coaching small business owners.",
      achievements: [
        "Managed and created daily content for social media page",
        "Product management from ideation to production and sale conversion",
        "Grew a steady base of over 50 returning customers",
        "Designed 20+ logos, flyers and brand identity starter packs",
        "Organized online trainings with over 150 students in attendance",
        "Coached over 50+ small business owners on brand aesthetics"
      ]
    },
    {
      title: "Assistant News & Program Producer",
      company: "Channels Television (Internship)",
      location: "Isheri North, Lagos",
      period: "Internship",
      description: "Gained experience in media production and content creation during internship.",
      achievements: [
        "Collation of relevant News stories across Nigeria",
        "Preparing News line-ups and bars",
        "Relating with News correspondents across Nigeria",
        "Wrote and published stories on Channels TV website"
      ]
    }
  ]

  return (
    <section id="experience" className="section-padding bg-gray-50">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A journey of growth and achievement across various roles in product management, 
            brand management, and media production.
          </p>
        </motion.div>

        <div className="space-y-8">
          {experiences.map((experience, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="card p-8"
            >
              <div className="grid lg:grid-cols-3 gap-6">
                {/* Left side - Company info */}
                <div className="lg:col-span-1">
                  <div className="flex items-center gap-3 mb-3">
                    <Building className="w-5 h-5 text-primary-600" />
                    <h3 className="text-xl font-bold text-gray-900">{experience.title}</h3>
                  </div>
                  
                  <div className="space-y-2 text-gray-600">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      <span>{experience.company}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>{experience.period}</span>
                    </div>
                    <div className="text-sm text-gray-500">
                      {experience.location}
                    </div>
                  </div>
                </div>

                {/* Right side - Description and achievements */}
                <div className="lg:col-span-2">
                  <p className="text-gray-700 mb-4 leading-relaxed">
                    {experience.description}
                  </p>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Key Achievements:</h4>
                    <ul className="space-y-2">
                      {experience.achievements.map((achievement, achievementIndex) => (
                        <li key={achievementIndex} className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-primary-600 rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-gray-600">{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Certifications & <span className="gradient-text">Training</span>
          </h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              "AWS Certified Cloud Practitioner",
              "AWS Partner Accreditation (Technical)",
              "AWS Partner: Sales Accreditation (Business)",
              "Post Graduate Diploma in Customer Relationship Management",
              "Digital Product Management - University of Virginia",
              "Agile Software Development - University of Minnesota",
              "Project Management - Google (Coursera)",
              "Scrum Master Training - LearnQuest",
              "Digital Marketing - Google Digital Skills for Africa"
            ].map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="bg-white p-4 rounded-lg border border-gray-200 hover:border-primary-300 transition-colors"
              >
                <div className="text-sm font-medium text-gray-900">{cert}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Experience
