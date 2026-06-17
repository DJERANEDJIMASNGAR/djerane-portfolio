import { motion } from "framer-motion";
import { Code2, Terminal, Rocket, Coffee } from "lucide-react";

export function About() {
  return (
    <section className="py-24 relative" id="about">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          className="mb-16 md:mb-24"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-4 mb-4">
            <span className="h-[1px] w-12 bg-primary" />
            <span className="text-primary font-mono text-sm tracking-wider uppercase">01. À Propos</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold">L'humain derrière le code.</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          <motion.div 
            className="space-y-6 text-lg text-muted-foreground leading-relaxed"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <p>
              Étudiant passionné en développement web et mobile, j'explore l'univers de la programmation avec une curiosité insatiable. Mon objectif : transformer des idées complexes en interfaces intuitives et performantes.
            </p>
            <p>
              Je suis actuellement à la recherche de nouvelles opportunités professionnelles pour mettre en pratique mes connaissances, relever de nouveaux défis et contribuer à des projets innovants. 
            </p>
            <p>
              Ma philosophie de travail repose sur l'apprentissage continu, la rigueur technique et l'attention aux détails. Chaque ligne de code est une opportunité de créer quelque chose de mémorable.
            </p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-2 gap-6"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <div className="bg-card border border-border p-6 rounded-2xl flex flex-col items-center text-center hover:border-primary/50 transition-colors">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-4">
                <Rocket size={24} />
              </div>
              <span className="text-3xl font-bold text-foreground mb-2">4+</span>
              <span className="text-sm text-muted-foreground font-medium">Projets réalisés</span>
            </div>
            
            <div className="bg-card border border-border p-6 rounded-2xl flex flex-col items-center text-center hover:border-primary/50 transition-colors mt-6 md:mt-12">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-4">
                <Code2 size={24} />
              </div>
              <span className="text-3xl font-bold text-foreground mb-2">10+</span>
              <span className="text-sm text-muted-foreground font-medium">Technologies maîtrisées</span>
            </div>
            
            <div className="bg-card border border-border p-6 rounded-2xl flex flex-col items-center text-center hover:border-primary/50 transition-colors">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-4">
                <Terminal size={24} />
              </div>
              <span className="text-3xl font-bold text-foreground mb-2">100%</span>
              <span className="text-sm text-muted-foreground font-medium">Déterminé</span>
            </div>
            
            <div className="bg-card border border-border p-6 rounded-2xl flex flex-col items-center text-center hover:border-primary/50 transition-colors mt-6 md:mt-12">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-4">
                <Coffee size={24} />
              </div>
              <span className="text-3xl font-bold text-foreground mb-2">Infini</span>
              <span className="text-sm text-muted-foreground font-medium">Café consommé</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
