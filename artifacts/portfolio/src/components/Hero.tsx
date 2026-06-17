import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Phone, ArrowRight, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="min-h-[100dvh] flex items-center pt-24 pb-12 relative overflow-hidden" id="hero">
      {/* Background decorations */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-20">
          
          <motion.div 
            className="flex-1 text-center md:text-left"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              Disponible pour de nouvelles opportunités
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4">
              <span className="block text-muted-foreground text-2xl md:text-3xl mb-2 font-mono">&lt;hello_world&gt;</span>
              Je suis <span className="text-foreground">DJERANE</span>
              <br />
              <span className="text-foreground">DJIMASNGAR</span>
            </h1>
            
            <h2 className="text-2xl md:text-3xl font-display text-primary mb-6">
              Développeur Web & Mobile
            </h2>
            
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto md:mx-0">
              Je conçois et développe des applications modernes, performantes et élégantes. 
              Passionné par le code et la résolution de problèmes complexes.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start mb-12">
              <Button asChild size="lg" className="rounded-full w-full sm:w-auto gap-2">
                <a href="#projects">
                  Voir mes projets <ArrowRight size={18} />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full w-full sm:w-auto gap-2 border-primary/30 hover:border-primary hover:bg-primary/5">
                <a href="#">
                  <Download size={18} /> Télécharger mon CV
                </a>
              </Button>
            </div>
            
            <div className="flex items-center justify-center md:justify-start gap-6">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors hover:-translate-y-1 transform duration-200">
                <Github size={24} />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors hover:-translate-y-1 transform duration-200">
                <Linkedin size={24} />
              </a>
              <a href="mailto:contact@example.com" className="text-muted-foreground hover:text-primary transition-colors hover:-translate-y-1 transform duration-200">
                <Mail size={24} />
              </a>
              <a href="tel:+23569587958" className="text-muted-foreground hover:text-primary transition-colors hover:-translate-y-1 transform duration-200">
                <Phone size={24} />
              </a>
            </div>
          </motion.div>

          <motion.div 
            className="flex-1 flex justify-center md:justify-end"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          >
            <div className="relative">
              {/* Decorative elements around the photo */}
              <div className="absolute -inset-4 border border-primary/20 rounded-full border-dashed animate-[spin_20s_linear_infinite]" />
              <div className="absolute -inset-8 border border-primary/10 rounded-full border-dashed animate-[spin_30s_linear_infinite_reverse]" />
              
              {/* Profile Photo Placeholder */}
              <div className="w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full bg-card border-4 border-background shadow-2xl flex items-center justify-center relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <span className="text-8xl font-display font-bold text-primary">DD</span>
                {/* To replace with an actual image: */}
                {/* <img src="/path/to/photo.jpg" alt="Djerane Djimasngar" className="w-full h-full object-cover" /> */}
              </div>
              
              {/* Floating badge */}
              <div className="absolute bottom-4 -right-4 bg-background border border-primary/30 rounded-lg p-3 shadow-xl flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-primary" />
                <span className="font-mono text-sm font-medium">Ready to code</span>
              </div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
