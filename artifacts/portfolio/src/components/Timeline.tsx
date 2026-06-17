import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

const educationData = [
  {
    year: "2024 - Présent",
    school: "École de Technologie Supérieure",
    degree: "Licence Professionnelle en Développement Web & Mobile",
    description: "Spécialisation en architectures front-end modernes et développement d'applications mobiles natives et multiplateformes."
  },
  {
    year: "2022 - 2024",
    school: "Institut Universitaire d'Informatique",
    degree: "BTS Informatique de Gestion",
    description: "Formation fondamentale en algorithmie, bases de données, réseaux et langages de programmation (Java, PHP, SQL)."
  },
  {
    year: "2021",
    school: "Lycée Technique",
    degree: "Baccalauréat Scientifique, option Mathématiques",
    description: "Mention Bien. Focus sur les mathématiques appliquées et les sciences physiques."
  }
];

export function Timeline() {
  return (
    <section className="py-24 bg-card/30 border-y border-border" id="timeline">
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
            <span className="text-primary font-mono text-sm tracking-wider uppercase">04. Parcours</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold">Formation académique.</h2>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <div className="relative border-l-2 border-border/50 ml-4 md:ml-6 space-y-12 pb-8">
            {educationData.map((item, index) => (
              <motion.div 
                key={index}
                className="relative pl-10 md:pl-16"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                {/* Timeline dot */}
                <div className="absolute top-0 left-[-11px] w-5 h-5 rounded-full bg-background border-4 border-primary ring-4 ring-background" />
                
                {/* Content */}
                <div className="flex flex-col gap-2">
                  <span className="inline-block px-3 py-1 bg-primary/10 text-primary font-mono text-sm rounded-md w-fit mb-2">
                    {item.year}
                  </span>
                  <h3 className="text-xl md:text-2xl font-bold font-display">
                    {item.degree}
                  </h3>
                  <div className="flex items-center gap-2 text-muted-foreground font-medium mb-2">
                    <GraduationCap size={18} className="text-primary/70" />
                    <span>{item.school}</span>
                  </div>
                  <p className="text-muted-foreground text-sm md:text-base">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
            
            {/* End dot */}
            <div className="absolute bottom-0 left-[-7px] w-3 h-3 rounded-full bg-border" />
          </div>
        </div>
      </div>
    </section>
  );
}
