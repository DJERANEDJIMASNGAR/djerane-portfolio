import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";
import imgProject1 from "@/assets/projects/project-1.png";
import imgProject2 from "@/assets/projects/project-2.png";
import imgProject3 from "@/assets/projects/project-3.png";
import imgProject4 from "@/assets/projects/project-4.png";
import imgProject5 from "@/assets/projects/project-5.png";
import imgProject6 from "@/assets/projects/project-6.png";

const projects = [
  {
    title: "CyberAnalytics Dashboard",
    description: "Tableau de bord de sécurité analytique avec visualisation des données en temps réel, alertes intelligentes et cartographie réseau.",
    image: imgProject1,
    tags: ["React", "TypeScript", "Tailwind CSS", "Recharts"],
    github: "#",
    demo: "#"
  },
  {
    title: "NeoBank Mobile App",
    description: "Application bancaire mobile native avec gestion des comptes, transferts P2P et suivi budgétaire intuitif.",
    image: imgProject2,
    tags: ["React Native", "Expo", "Zustand", "Node.js"],
    github: "#",
    demo: "#"
  },
  {
    title: "DevForge Terminal",
    description: "Environnement de développement cloud avec éditeur de code intégré, terminal virtuel et collaboration en temps réel.",
    image: imgProject3,
    tags: ["React", "Node.js", "Socket.io", "Docker"],
    github: "#",
    demo: "#"
  },
  {
    title: "Aura E-commerce",
    description: "Plateforme de commerce électronique headless avec panier persistant, paiement sécurisé et tableau de bord administrateur.",
    image: imgProject4,
    tags: ["Next.js", "Stripe", "Prisma", "PostgreSQL"],
    github: "#",
    demo: "#"
  },
  {
    title: "SmartHome Hub",
    description: "Interface de contrôle IoT pour maisons intelligentes. Gestion de l'éclairage, climatisation et sécurité centralisée.",
    image: imgProject5,
    tags: ["Flutter", "Dart", "Firebase", "MQTT"],
    github: "#",
    demo: "#"
  },
  {
    title: "NeuralNet Visualizer",
    description: "Outil éducatif pour la visualisation d'algorithmes d'apprentissage automatique et la construction de modèles de réseaux de neurones.",
    image: imgProject6,
    tags: ["Python", "TensorFlow", "React", "D3.js"],
    github: "#",
    demo: "#"
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export function Projects() {
  return (
    <section className="py-24 relative" id="projects">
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
            <span className="text-primary font-mono text-sm tracking-wider uppercase">03. Projets</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold">Mes réalisations.</h2>
        </motion.div>

        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {projects.map((project, index) => (
            <motion.div 
              key={index} 
              variants={itemVariants}
              className="group bg-card border border-border rounded-2xl overflow-hidden flex flex-col"
            >
              {/* Image Container with Hover Effect */}
              <div className="relative aspect-video overflow-hidden bg-muted">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-background/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 backdrop-blur-sm">
                  <a href={project.github} className="w-12 h-12 rounded-full bg-primary/20 text-primary flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors" title="Code source">
                    <Github size={20} />
                  </a>
                  <a href={project.demo} className="w-12 h-12 rounded-full bg-primary/20 text-primary flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors" title="Live demo">
                    <ExternalLink size={20} />
                  </a>
                </div>
              </div>
              
              {/* Content */}
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors font-display">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-6 flex-1 line-clamp-3">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tags.map((tag) => (
                    <span key={tag} className="text-xs font-mono text-primary/80 bg-primary/10 px-2 py-1 rounded">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
