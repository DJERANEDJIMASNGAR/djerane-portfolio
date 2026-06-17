import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";

export function Footer() {
  const scrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-border bg-background pt-16 pb-8">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-end gap-8 mb-12">
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 group mb-4">
              <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center text-primary font-display font-bold text-lg">
                DD
              </div>
              <span className="font-bold font-display text-xl tracking-tight">DJERANE</span>
            </div>
            <p className="text-muted-foreground max-w-sm">
              Développeur passionné créant des expériences numériques performantes et mémorables.
            </p>
          </div>
          
          <div className="flex flex-col items-center md:items-end gap-6">
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all">
                <Github size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all">
                <Linkedin size={18} />
              </a>
              <a href="mailto:contact@example.com" className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all">
                <Mail size={18} />
              </a>
            </div>
            
            <a 
              href="#hero" 
              onClick={scrollToTop}
              className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors group"
            >
              Retour en haut
              <span className="w-6 h-6 rounded-full bg-card border border-border flex items-center justify-center group-hover:border-primary transition-colors">
                <ArrowUp size={14} className="group-hover:-translate-y-0.5 transition-transform" />
              </span>
            </a>
          </div>
        </div>
        
        <div className="border-t border-border/50 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>
            &copy; 2025 DJERANE DJIMASNGAR. Tous droits réservés.
          </p>
          <div className="flex items-center gap-1">
            Conçu avec <span className="text-primary font-mono">&lt;passion /&gt;</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
