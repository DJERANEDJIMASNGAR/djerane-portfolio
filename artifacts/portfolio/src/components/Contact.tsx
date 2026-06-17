import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function Contact() {
  return (
    <section className="py-24 relative" id="contact">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          className="mb-16 md:mb-24 text-center max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <span className="h-[1px] w-8 bg-primary" />
            <span className="text-primary font-mono text-sm tracking-wider uppercase">05. Contact</span>
            <span className="h-[1px] w-8 bg-primary" />
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Travaillons ensemble.</h2>
          <p className="text-muted-foreground text-lg">
            Actuellement à la recherche de nouvelles opportunités. Que ce soit pour une question, un projet ou simplement pour dire bonjour, ma boîte de réception est toujours ouverte !
          </p>
        </motion.div>

        <div className="grid md:grid-cols-5 gap-12 lg:gap-20 max-w-5xl mx-auto">
          {/* Contact Info */}
          <motion.div 
            className="md:col-span-2 space-y-8"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div>
              <h3 className="text-2xl font-bold mb-6 font-display">Coordonnées</h3>
              <div className="space-y-6">
                <a href="mailto:contact@example.com" className="flex items-start gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-card border border-border flex items-center justify-center text-primary group-hover:border-primary/50 group-hover:bg-primary/5 transition-colors shrink-0">
                    <Mail size={24} />
                  </div>
                  <div>
                    <span className="block text-sm font-medium text-muted-foreground mb-1">Email</span>
                    <span className="block text-foreground font-medium group-hover:text-primary transition-colors">hello@djerane.dev</span>
                  </div>
                </a>
                
                <a href="tel:+23569587958" className="flex items-start gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-card border border-border flex items-center justify-center text-primary group-hover:border-primary/50 group-hover:bg-primary/5 transition-colors shrink-0">
                    <Phone size={24} />
                  </div>
                  <div>
                    <span className="block text-sm font-medium text-muted-foreground mb-1">Téléphone</span>
                    <span className="block text-foreground font-medium group-hover:text-primary transition-colors">+235 69 58 79 58</span>
                  </div>
                </a>
                
                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 rounded-xl bg-card border border-border flex items-center justify-center text-primary group-hover:border-primary/50 group-hover:bg-primary/5 transition-colors shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <span className="block text-sm font-medium text-muted-foreground mb-1">Localisation</span>
                    <span className="block text-foreground font-medium">N'Djaména, Tchad<br/><span className="text-sm text-muted-foreground">(Disponible en remote)</span></span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            className="md:col-span-3"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <form className="bg-card border border-border p-8 rounded-2xl space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-muted-foreground">Nom complet</label>
                  <Input id="name" placeholder="John Doe" className="bg-background border-border focus-visible:ring-primary" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-muted-foreground">Adresse email</label>
                  <Input id="email" type="email" placeholder="john@example.com" className="bg-background border-border focus-visible:ring-primary" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-medium text-muted-foreground">Sujet</label>
                <Input id="subject" placeholder="Proposition de projet" className="bg-background border-border focus-visible:ring-primary" />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-muted-foreground">Message</label>
                <Textarea 
                  id="message" 
                  placeholder="Bonjour Djerane, j'aimerais vous parler de..." 
                  className="min-h-[150px] bg-background border-border focus-visible:ring-primary resize-none" 
                />
              </div>
              
              <Button type="button" className="w-full gap-2">
                Envoyer le message <Send size={16} />
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
