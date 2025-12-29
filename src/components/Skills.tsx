'use client'

import { motion } from 'framer-motion'
import { 
  SiPython, SiCplusplus,
  SiNumpy, SiPandas, SiScikitlearn,
  SiTensorflow, SiDocker
} from 'react-icons/si'
import { 
  SiStreamlit,
  SiFastapi,
  SiMlflow
} from 'react-icons/si'
import { FaChartLine } from 'react-icons/fa'

const skills = [
  { name: 'Python', icon: SiPython, color: '#3776AB', level: 90 },
  { name: 'C++', icon: SiCplusplus, color: '#00599C', level: 70 },
  { name: 'Matlab', icon: FaChartLine, color: '#0076A8', level: 80 },
  { name: 'NumPy', icon: SiNumpy, color: '#013243', level: 80 },
  { name: 'Pandas', icon: SiPandas, color: '#150458', level: 80 },
  { name: 'Matplotlib', icon: FaChartLine, color: '#11557C', level: 80 },
  { name: 'Scikit-learn', icon: SiScikitlearn, color: '#F7931E', level: 80 },
  { name: 'TensorFlow', icon: SiTensorflow, color: '#FF6F00', level: 70 },
  { name: 'LangChain', icon: SiPython, color: '#1C3C3A', level: 70 },
  { name: 'Hugging Face', icon: SiPython, color: '#FFD21E', level: 70 },
  { name: 'Streamlit', icon: SiStreamlit, color: '#FF2B2B', level: 70 },
  { name: 'FastAPI', icon: SiFastapi, color: '#009688', level: 60 },
  { name: 'Docker', icon: SiDocker, color: '#2496ED', level: 50 },
  { name: 'MLflow', icon: SiMlflow, color: '#0194E2', level: 50 },
]

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative">
      {/* Background Effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10 sm:mb-16 px-2"
        >
          <span className="text-primary text-xs sm:text-sm font-medium tracking-wider uppercase">My Skills</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-2">
            Technologies I <span className="gradient-text">Work With</span>
          </h2>
          <p className="text-gray-400 mt-3 sm:mt-4 max-w-2xl mx-auto text-sm sm:text-base">
            I&apos;m constantly learning and expanding my skill set. Here are the technologies 
            and tools I use to bring ideas to life.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3 sm:gap-4 md:gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -10, scale: 1.05 }}
              className="group"
            >
              <div className="glass rounded-xl sm:rounded-2xl p-3 sm:p-4 md:p-6 text-center h-full hover:bg-white/10 transition-all duration-300 glow-hover">
                <div 
                  className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 mx-auto mb-2 sm:mb-3 md:mb-4 flex items-center justify-center rounded-lg sm:rounded-xl transition-all duration-300"
                  style={{ backgroundColor: `${skill.color}15` }}
                >
                  <skill.icon 
                    className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 group-hover:scale-110 transition-transform duration-300"
                    style={{ color: skill.color }}
                  />
                </div>
                <h3 className="font-medium text-xs sm:text-sm mb-1 sm:mb-2">{skill.name}</h3>
                
                {/* Skill Level Bar */}
                <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: index * 0.05 }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: skill.color }}
                  />
                </div>
                <span className="text-xs text-gray-500 mt-1 block">{skill.level}%</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Skills Text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-10 sm:mt-16 text-center px-2"
        >
          <p className="text-gray-400 text-sm sm:text-base">
            Also experienced with: 
            <span className="text-gray-300"> Problem Solving, Data Analysis, Deep Learning, Computer Vision, NLP, GitHub, VS Code</span>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
