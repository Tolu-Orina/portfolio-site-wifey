import { motion } from 'framer-motion'
import { Users, Target, BarChart3, Lightbulb } from 'lucide-react'

const About = () => {
  const strengths = [
    {
      icon: <Target className="w-6 h-6" />,
      title: "Strategic Thinking",
      description: "Ability to align product vision with business objectives and create actionable roadmaps."
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "User-Centered Design",
      description: "Focus on understanding user needs and designing products that deliver exceptional experiences."
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "Agile Methodology",
      description: "Proficiency in Agile frameworks (Scrum, Kanban) for iterative product development."
    },
    {
      icon: <Lightbulb className="w-6 h-6" />,
      title: "Leadership & Communication",
      description: "Leading cross-functional teams and fostering collaborative, productive work environments."
    }
  ]

  return (
    <section id="about" className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A dynamic and results-driven Product Manager with a strong passion for managing people, 
            products, and enhancing user experiences.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - About text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Professional Journey
            </h3>
            <div className="space-y-4 text-gray-600">
              <p>
                With a robust background in delivery management, project and product management, 
                and a foundational understanding of business analysis, I excel in aligning 
                cross-functional teams to deliver high-quality products that meet user needs 
                and drive business growth.
              </p>
              <p>
                Known for my ability to navigate complex challenges, I leverage my expertise 
                to streamline processes, foster collaboration, and deliver impactful solutions 
                that improve overall user satisfaction.
              </p>
              <p>
                My commitment to continuous improvement and people-centric leadership ensures 
                that both teams and products achieve their full potential.
              </p>
            </div>

            {/* Education */}
            <div className="mt-8 p-6 bg-gray-50 rounded-xl">
              <h4 className="text-lg font-semibold text-gray-900 mb-4">Education</h4>
              <div className="space-y-3">
                <div>
                  <div className="font-medium text-gray-900">B.A - Mass Communication (Second Class Upper)</div>
                  <div className="text-gray-600">University of Benin • 2019</div>
                </div>
                <div>
                  <div className="font-medium text-gray-900">Senior School Certificate</div>
                  <div className="text-gray-600">Golden Step Secondary School, Lagos • 2013</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right side - Core strengths */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Core Strengths
            </h3>
            {strengths.map((strength, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card p-6"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center text-primary-600">
                    {strength.icon}
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">
                      {strength.title}
                    </h4>
                    <p className="text-gray-600">
                      {strength.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
