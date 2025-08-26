import { motion } from 'framer-motion'
import { 
  Code, 
  Users, 
  BarChart3, 
  Target, 
  Lightbulb, 
  MessageSquare,
  Settings,
  Zap,
  Shield,
  TrendingUp
} from 'lucide-react'

const Skills = () => {
  const skillCategories = [
    {
      title: "Product Management",
      icon: <Target className="w-6 h-6" />,
      skills: [
        { name: "Product Strategy", level: 95 },
        { name: "User Research", level: 90 },
        { name: "Product Roadmapping", level: 92 },
        { name: "A/B Testing", level: 88 },
        { name: "Market Analysis", level: 85 }
      ]
    },
    {
      title: "Agile & Project Management",
      icon: <BarChart3 className="w-6 h-6" />,
      skills: [
        { name: "Scrum Methodology", level: 95 },
        { name: "Sprint Planning", level: 92 },
        { name: "Stakeholder Management", level: 90 },
        { name: "Risk Management", level: 88 },
        { name: "Team Leadership", level: 93 }
      ]
    },
    {
      title: "Tools & Technologies",
      icon: <Code className="w-6 h-6" />,
      skills: [
        { name: "Jira", level: 90 },
        { name: "Notion", level: 85 },
        { name: "Figma", level: 80 },
        { name: "Trello", level: 88 },
        { name: "Microsoft Office", level: 92 }
      ]
    },
    {
      title: "Communication & Leadership",
      icon: <Users className="w-6 h-6" />,
      skills: [
        { name: "Cross-functional Collaboration", level: 95 },
        { name: "Presentation Skills", level: 90 },
        { name: "Conflict Resolution", level: 88 },
        { name: "Mentoring", level: 85 },
        { name: "Strategic Communication", level: 92 }
      ]
    },
    {
      title: "Digital Marketing",
      icon: <TrendingUp className="w-6 h-6" />,
      skills: [
        { name: "Social Media Management", level: 90 },
        { name: "Content Strategy", level: 88 },
        { name: "Brand Management", level: 85 },
        { name: "Customer Relationship", level: 92 },
        { name: "Analytics & Reporting", level: 87 }
      ]
    },
    {
      title: "Cloud & Technical",
      icon: <Zap className="w-6 h-6" />,
      skills: [
        { name: "AWS Cloud Services", level: 80 },
        { name: "Learning Management Systems", level: 85 },
        { name: "Data Analysis", level: 82 },
        { name: "API Integration", level: 75 },
        { name: "Technical Documentation", level: 88 }
      ]
    }
  ]

  const softSkills = [
    { name: "Strategic Thinking", icon: <Lightbulb className="w-5 h-5" /> },
    { name: "Problem Solving", icon: <Settings className="w-5 h-5" /> },
    { name: "Adaptability", icon: <Zap className="w-5 h-5" /> },
    { name: "Empathy", icon: <Users className="w-5 h-5" /> },
    { name: "Time Management", icon: <BarChart3 className="w-5 h-5" /> },
    { name: "Innovation", icon: <Lightbulb className="w-5 h-5" /> }
  ]

  return (
    <section id="skills" className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Skills & <span className="gradient-text">Expertise</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A comprehensive skill set developed through years of experience in product management, 
            agile methodologies, and digital transformation.
          </p>
        </motion.div>

        {/* Technical Skills */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="card p-6"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center text-primary-600">
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900">{category.title}</h3>
              </div>

              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-gray-700">{skill.name}</span>
                      <span className="text-sm text-gray-500">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, delay: skillIndex * 0.1 }}
                        viewport={{ once: true }}
                        className="bg-gradient-to-r from-primary-500 to-secondary-500 h-2 rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Soft Skills */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Soft <span className="gradient-text">Skills</span>
          </h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {softSkills.map((skill, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gray-50 p-6 rounded-xl border border-gray-200 hover:border-primary-300 transition-all duration-300 hover:shadow-md"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center text-primary-600">
                    {skill.icon}
                  </div>
                  <span className="font-medium text-gray-900">{skill.name}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Key Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-r from-primary-50 to-secondary-50 rounded-2xl p-8"
        >
          <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Key <span className="gradient-text">Achievements</span>
          </h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { number: "50%+", label: "Social Media Conversion Rate" },
              { number: "20+", label: "Brand Identity Designs" },
              { number: "150+", label: "Students Trained" },
              { number: "100%", label: "Project Success Rate" }
            ].map((achievement, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-3xl font-bold gradient-text mb-2">
                  {achievement.number}
                </div>
                <div className="text-gray-600">
                  {achievement.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
