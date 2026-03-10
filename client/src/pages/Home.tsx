import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link as ScrollLink } from "react-scroll";
import { Navbar } from "@/components/Navbar";
import { ProjectCard, TechTag } from "@/components/ProjectCard";
import { useTheme } from "@/hooks/use-theme";
import { useCreateMessage } from "@/hooks/use-messages";
import { FaLinkedin, FaGithub, FaEnvelope, FaChevronRight } from "react-icons/fa";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { api } from "@shared/routes";
import { z } from "zod";
import { Loader2, Send, Cpu } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const teamMembers = ["Bashar", "Amer", "Hossam", "Ibrahim", "Momen"];

export default function Home() {
  const { theme } = useTheme();
  const isDark = theme === "dark" || (theme === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);
  const { toast } = useToast();

  const createMessage = useCreateMessage();
  
  const form = useForm<z.infer<typeof api.messages.create.input>>({
    resolver: zodResolver(api.messages.create.input),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const onSubmit = (data: z.infer<typeof api.messages.create.input>) => {
    createMessage.mutate(data, {
      onSuccess: () => {
        toast({
          title: "Message Sent!",
          description: "Thank you for reaching out. We will get back to you soon.",
        });
        form.reset();
      },
      onError: (error) => {
        toast({
          title: "Error",
          description: error.message,
          variant: "destructive",
        });
      }
    });
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Dynamic Background */}
      <div className={`fixed inset-0 -z-10 ${isDark ? 'animated-bg' : 'light-animated-bg'}`}></div>
      
      {/* Noise Texture Overlay for Premium Feel */}
      <div className="fixed inset-0 -z-10 opacity-[0.03] pointer-events-none mix-blend-overlay" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.65\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")' }}></div>

      <Navbar />

      <main>
        {/* HERO SECTION */}
        <section id="home" className="min-h-screen flex items-center justify-center pt-20 px-4">
          <div className="max-w-5xl mx-auto text-center relative z-10">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="space-y-8"
            >
              <motion.div variants={fadeInUp} className="inline-block mb-4">
                <span className="px-4 py-2 rounded-full glass-panel text-sm font-medium text-foreground border border-primary/20 shadow-lg shadow-primary/10">
                  AISPIRE AI Engineering Program
                </span>
              </motion.div>
              
              <motion.h1 variants={fadeInUp} className="text-6xl md:text-8xl font-black tracking-tight text-foreground leading-[1.1]">
                We are <br />
                <span className="text-gradient">DIY AI</span>
              </motion.h1>
              
              <motion.p variants={fadeInUp} className="text-xl md:text-2xl text-muted-foreground font-light max-w-3xl mx-auto">
                Building the future of intelligent systems through scalable data pipelines, sophisticated ML models, and production-ready NLP tools.
              </motion.p>
              
              <motion.div variants={fadeInUp} className="flex flex-wrap justify-center gap-3 pt-4">
                {teamMembers.map((member, i) => (
                  <span key={member} className="px-4 py-1.5 rounded-lg bg-foreground/5 text-foreground/80 font-medium text-sm border border-foreground/10">
                    {member}
                  </span>
                ))}
              </motion.div>
              
              <motion.div variants={fadeInUp} className="pt-8">
                <ScrollLink 
                  to="projects" 
                  smooth={true} 
                  duration={800}
                  offset={-80}
                  className="group relative inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white bg-primary rounded-xl overflow-hidden cursor-pointer shadow-xl shadow-primary/30 transition-all hover:scale-105 hover:shadow-primary/50 active:scale-95"
                >
                  <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-primary via-accent to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[length:200%_auto] animate-[textShine_2s_linear_infinite]"></span>
                  <span className="relative flex items-center gap-2">
                    View Projects <FaChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </ScrollLink>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="py-24 px-4 relative">
          <div className="max-w-4xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="glass-card rounded-3xl p-10 md:p-16 border border-border/50 text-center relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
              
              <h2 className="text-3xl md:text-5xl font-bold mb-8 text-foreground relative z-10">Who We Are</h2>
              <div className="space-y-6 text-lg md:text-xl text-muted-foreground leading-relaxed relative z-10 font-light">
                <p>
                  We are a dedicated team of five engineers part of the <strong className="text-foreground">AISPIRE AI Engineering program</strong>.
                </p>
                <p>
                  Our collective mission is to transition from foundational concepts to advanced, end-to-end solutions. We build real-world systems encompassing everything from robust data pipelines to cutting-edge machine learning models, specialized NLP tools, and fully deployed AI services.
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" className="py-24 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-4xl md:text-5xl font-bold mb-4 text-foreground"
              >
                Our Journey & Projects
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-lg text-muted-foreground max-w-2xl mx-auto"
              >
                Organized by phases mirroring our progression through the AI engineering curriculum.
              </motion.p>
            </div>

            <div className="space-y-24">
              {/* Phase 1 */}
              <div>
                <h3 className="text-2xl font-bold mb-8 flex items-center gap-4 text-foreground border-b border-border/50 pb-4">
                  <span className="w-10 h-10 rounded-lg bg-primary/20 text-primary flex items-center justify-center text-sm">P1</span>
                  Phase 1: Foundations <span className="text-sm font-normal text-muted-foreground ml-auto hidden sm:block">(Modules M1–M4)</span>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  <ProjectCard 
                    title="Data Engineering Pipeline"
                    description="A robust ETL pipeline extracting data, transforming it with Pandas, and loading it into a structured PostgreSQL database."
                    tags={[{name: "Python", icon: "Python"}, {name: "Pandas", icon: "Pandas"}, {name: "PostgreSQL", icon: "PostgreSQL"}]}
                    comingSoon={true}
                    delay={0.1}
                  />
                  <ProjectCard 
                    title="Exploratory Data Analysis"
                    description="Comprehensive statistical analysis and visualization dashboard built to uncover hidden patterns in raw datasets."
                    tags={[{name: "Python", icon: "Python"}, {name: "Pandas", icon: "Pandas"}]}
                    comingSoon={true}
                    delay={0.2}
                  />
                </div>
              </div>

              {/* Phase 2 */}
              <div>
                <h3 className="text-2xl font-bold mb-8 flex items-center gap-4 text-foreground border-b border-border/50 pb-4">
                  <span className="w-10 h-10 rounded-lg bg-accent/20 text-accent flex items-center justify-center text-sm">P2</span>
                  Phase 2: Machine Learning & NLP <span className="text-sm font-normal text-muted-foreground ml-auto hidden sm:block">(Modules M5–M7)</span>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  <ProjectCard 
                    title="Predictive Modeling Suite"
                    description="Training and evaluating multiple supervised learning algorithms using Scikit-Learn to predict housing prices."
                    tags={[{name: "Scikit-learn", icon: "Scikit-learn"}, {name: "Python", icon: "Python"}]}
                    comingSoon={true}
                    delay={0.1}
                  />
                  <ProjectCard 
                    title="Sentiment Analysis API"
                    description="Fine-tuning transformer models using PyTorch and HuggingFace to accurately classify text sentiment in real-time."
                    tags={[{name: "PyTorch", icon: "PyTorch"}, {name: "HuggingFace", icon: "HuggingFace"}]}
                    comingSoon={true}
                    delay={0.2}
                  />
                </div>
              </div>

              {/* Phase 3 */}
              <div>
                <h3 className="text-2xl font-bold mb-8 flex items-center gap-4 text-foreground border-b border-border/50 pb-4">
                  <span className="w-10 h-10 rounded-lg bg-blue-500/20 text-blue-500 flex items-center justify-center text-sm">P3</span>
                  Phase 3: Advanced Systems <span className="text-sm font-normal text-muted-foreground ml-auto hidden sm:block">(Modules M8–M9)</span>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  <ProjectCard 
                    title="Semantic Search Engine"
                    description="Building a high-performance vector search engine using Weaviate for intelligent document retrieval."
                    tags={[{name: "Weaviate", icon: "Weaviate"}, {name: "Python", icon: "Python"}]}
                    comingSoon={true}
                    delay={0.1}
                  />
                  <ProjectCard 
                    title="RAG Conversational Agent"
                    description="Retrieval-Augmented Generation chatbot utilizing LangChain to chat with proprietary knowledge bases."
                    tags={[{name: "LangChain", icon: "LangChain"}, {name: "Weaviate", icon: "Weaviate"}]}
                    comingSoon={true}
                    delay={0.2}
                  />
                </div>
              </div>

              {/* Phase 4 */}
              <div>
                <h3 className="text-2xl font-bold mb-8 flex items-center gap-4 text-foreground border-b border-border/50 pb-4">
                  <span className="w-10 h-10 rounded-lg bg-orange-500/20 text-orange-500 flex items-center justify-center text-sm">P4</span>
                  Phase 4: Deployment <span className="text-sm font-normal text-muted-foreground ml-auto hidden sm:block">(Modules M10–M11)</span>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  <ProjectCard 
                    title="Scalable Inference API"
                    description="Packaging ML models into ultra-fast asynchronous REST APIs with FastAPI and containerizing with Docker."
                    tags={[{name: "FastAPI", icon: "FastAPI"}, {name: "Docker", icon: "Docker"}]}
                    comingSoon={true}
                    delay={0.1}
                  />
                </div>
              </div>

              {/* Phase 5 */}
              <div>
                <h3 className="text-2xl font-bold mb-8 flex items-center gap-4 text-foreground border-b border-border/50 pb-4">
                  <span className="w-10 h-10 rounded-lg bg-red-500/20 text-red-500 flex items-center justify-center text-sm">P5</span>
                  Phase 5: Capstone <span className="text-sm font-normal text-muted-foreground ml-auto hidden sm:block">(Module M12)</span>
                </h3>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <ProjectCard 
                    title="End-to-End AI Service"
                    description="Our final capstone integrating data pipelines, fine-tuned LLMs, vector databases, and scalable deployment architectures into a single cohesive product."
                    tags={[{name: "FastAPI", icon: "FastAPI"}, {name: "PyTorch", icon: "PyTorch"}, {name: "Docker", icon: "Docker"}, {name: "PostgreSQL", icon: "PostgreSQL"}]}
                    comingSoon={true}
                    delay={0.1}
                  />
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="py-24 px-4">
          <div className="max-w-5xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass-card rounded-3xl p-8 md:p-12 shadow-2xl"
            >
              <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
                
                <div className="lg:col-span-2 space-y-8">
                  <div>
                    <h2 className="text-3xl font-bold text-foreground mb-4">Get in Touch</h2>
                    <p className="text-muted-foreground">
                      Interested in our projects or want to collaborate? Send us a message and we'll get back to you shortly.
                    </p>
                  </div>
                  
                  <div className="space-y-4">
                    <a href="mailto:hello@diy-ai.team" className="flex items-center gap-4 text-foreground hover:text-primary transition-colors p-4 rounded-xl hover:bg-foreground/5">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                        <FaEnvelope className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground font-medium">Email Us</p>
                        <p className="font-semibold">hello@diy-ai.team</p>
                      </div>
                    </a>
                    
                    <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-foreground hover:text-[#0A66C2] transition-colors p-4 rounded-xl hover:bg-foreground/5">
                      <div className="w-12 h-12 rounded-full bg-[#0A66C2]/10 flex items-center justify-center text-[#0A66C2]">
                        <FaLinkedin className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground font-medium">Connect on</p>
                        <p className="font-semibold">LinkedIn</p>
                      </div>
                    </a>
                    
                    <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-foreground hover:text-foreground transition-colors p-4 rounded-xl hover:bg-foreground/5">
                      <div className="w-12 h-12 rounded-full bg-foreground/10 flex items-center justify-center text-foreground">
                        <FaGithub className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground font-medium">Follow on</p>
                        <p className="font-semibold">GitHub</p>
                      </div>
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-3">
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 bg-background/50 p-8 rounded-2xl border border-border/50">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Your Name</label>
                      <input
                        {...form.register("name")}
                        className="w-full px-4 py-3 rounded-xl bg-background border-2 border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all duration-200"
                        placeholder="John Doe"
                      />
                      {form.formState.errors.name && (
                        <p className="text-destructive text-sm mt-1">{form.formState.errors.name.message}</p>
                      )}
                    </div>
                    
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Email Address</label>
                      <input
                        {...form.register("email")}
                        type="email"
                        className="w-full px-4 py-3 rounded-xl bg-background border-2 border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all duration-200"
                        placeholder="john@example.com"
                      />
                      {form.formState.errors.email && (
                        <p className="text-destructive text-sm mt-1">{form.formState.errors.email.message}</p>
                      )}
                    </div>
                    
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-foreground">Message</label>
                      <textarea
                        {...form.register("message")}
                        rows={4}
                        className="w-full px-4 py-3 rounded-xl bg-background border-2 border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all duration-200 resize-none"
                        placeholder="How can we help you?"
                      />
                      {form.formState.errors.message && (
                        <p className="text-destructive text-sm mt-1">{form.formState.errors.message.message}</p>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={createMessage.isPending}
                      className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-bold bg-primary text-primary-foreground shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/40 hover:-translate-y-0.5 active:translate-y-0 active:shadow-md disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none transition-all duration-200"
                    >
                      {createMessage.isPending ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" /> Sending...
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5" /> Send Message
                        </>
                      )}
                    </button>
                  </form>
                </div>
                
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border/50 py-12 px-4 relative z-10 bg-background/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Cpu className="w-6 h-6 text-primary" />
            <span className="font-display font-bold text-xl tracking-tight">DIY <span className="text-primary">AI</span></span>
          </div>
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} DIY AI Team. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            Part of the <span className="font-medium text-foreground">AISPIRE</span> Program
          </div>
        </div>
      </footer>
    </div>
  );
}
