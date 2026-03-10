import React from "react";
import Tilt from "react-parallax-tilt";
import { motion } from "framer-motion";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import { 
  SiPython, SiPandas, SiPostgresql, SiPytorch, 
  SiFastapi, SiDocker, SiScikitlearn, SiHuggingface
} from "react-icons/si";

export interface TechTag {
  name: string;
  icon: keyof typeof iconMap;
}

export interface ProjectCardProps {
  title: string;
  description: string;
  tags: TechTag[];
  githubUrl?: string;
  demoUrl?: string;
  comingSoon?: boolean;
  delay?: number;
}

const iconMap = {
  Python: SiPython,
  Pandas: SiPandas,
  PostgreSQL: SiPostgresql,
  PyTorch: SiPytorch,
  FastAPI: SiFastapi,
  Docker: SiDocker,
  "Scikit-learn": SiScikitlearn,
  HuggingFace: SiHuggingface,
  Weaviate: SiPostgresql, // Fallback for vector db
  LangChain: SiPython, // Fallback
};

export const ProjectCard: React.FC<ProjectCardProps> = ({ 
  title, description, tags, githubUrl, demoUrl, comingSoon, delay = 0 
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay }}
      className="h-full"
    >
      <Tilt
        tiltMaxAngleX={8}
        tiltMaxAngleY={8}
        scale={1.02}
        transitionSpeed={2000}
        className="h-full"
        glareEnable={true}
        glareMaxOpacity={0.15}
        glareColor="#ffffff"
        glarePosition="all"
        tiltReverse={true}
      >
        <div className="glass-card rounded-2xl p-6 h-full flex flex-col relative overflow-hidden group">
          
          {/* Animated Glow Element */}
          <div className="absolute -inset-1 bg-gradient-to-r from-primary to-accent opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-20 z-0 rounded-2xl pointer-events-none" />
          
          <div className="relative z-10 flex-grow flex flex-col">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-xl font-bold text-foreground">{title}</h3>
              {comingSoon && (
                <span className="text-[10px] uppercase tracking-wider font-bold px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
                  Coming Soon
                </span>
              )}
            </div>
            
            <p className="text-muted-foreground text-sm flex-grow mb-6">
              {description}
            </p>
            
            <div className="flex flex-wrap gap-2 mb-6">
              {tags.map((tag, idx) => {
                const Icon = iconMap[tag.icon] || SiPython;
                return (
                  <div 
                    key={idx} 
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-foreground/5 border border-foreground/10 text-xs font-medium text-foreground/80"
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {tag.name}
                  </div>
                );
              })}
            </div>
            
            <div className="flex gap-3 mt-auto">
              <a 
                href={githubUrl || "#"} 
                onClick={(e) => (!githubUrl || comingSoon) && e.preventDefault()}
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl font-medium text-sm transition-all duration-300 ${
                  comingSoon 
                    ? "bg-foreground/5 text-foreground/40 cursor-not-allowed" 
                    : "bg-foreground/10 hover:bg-foreground/20 text-foreground hover:shadow-md hover:-translate-y-0.5"
                }`}
              >
                <FaGithub /> Repo
              </a>
              <a 
                href={demoUrl || "#"} 
                onClick={(e) => (!demoUrl || comingSoon) && e.preventDefault()}
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl font-medium text-sm transition-all duration-300 ${
                  comingSoon 
                    ? "bg-primary/10 text-primary/40 cursor-not-allowed" 
                    : "bg-primary/10 hover:bg-primary text-primary hover:text-primary-foreground hover:shadow-lg hover:shadow-primary/25 hover:-translate-y-0.5"
                }`}
              >
                <FaExternalLinkAlt className="w-3 h-3" /> Live Demo
              </a>
            </div>
          </div>
        </div>
      </Tilt>
    </motion.div>
  );
};
