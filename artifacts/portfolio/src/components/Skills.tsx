import { motion } from "framer-motion";

const skillsData = [
  {
    category: "Frontend",
    icon: "🎨",
    skills: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Tailwind CSS"]
  },
  {
    category: "Backend",
    icon: "⚙️",
    skills: ["Node.js", "Express", "PHP", "MySQL", "PostgreSQL", "REST APIs"]
  },
  {
    category: "Mobile",
    icon: "📱",
    skills: ["Flutter", "React Native", "Kotlin", "Dart"]
  },
  {
    category: "Outils",
    icon: "🛠️",
    skills: ["Git", "GitHub", "VS Code", "Figma", "Docker", "Postman"]
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export function Skills() {
  return (
    <section className="py-24 bg-card/30 border-y border-border" id="skills">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-4 mb-4">
            <span className="h-[1px] w-12 bg-primary" />
            <span className="text-primary font-mono text-sm tracking-wider uppercase">02. Compétences</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold">Mon arsenal technique.</h2>
        </motion.div>

        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {skillsData.map((group, index) => (
            <motion.div 
              key={index}
              variants={itemVariants}
              className="bg-background border border-border p-8 rounded-2xl relative group overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110" />
              
              <h3 className="text-xl font-bold mb-6 font-display flex items-center gap-3">
                <span className="text-primary font-mono opacity-50 text-sm">0{index + 1}.</span>
                {group.category}
              </h3>
              
              <div className="flex flex-wrap gap-2 relative z-10">
                {group.skills.map((skill) => (
                  <span 
                    key={skill}
                    className="px-3 py-1.5 bg-secondary text-secondary-foreground text-sm rounded-md font-medium border border-border/50 group-hover:border-primary/20 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
