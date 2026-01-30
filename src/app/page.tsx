import Link from 'next/link';
import { ArrowRight, Github, Linkedin, Mail, Star } from 'lucide-react';
import { getFeaturedRepositories } from '@/lib/github';
import MotionWrapper, { fadeIn, staggerContainer } from '@/components/MotionWrapper';
import * as motion from "framer-motion/client";

export default async function Home() {
  const featuredProjects = await getFeaturedRepositories();

  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full py-24 md:py-36 px-4 text-center relative overflow-hidden">
        <MotionWrapper className="max-w-4xl mx-auto space-y-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-block px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300 text-sm font-medium mb-4"
          >
            Disponible para trabajar
          </motion.div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 dark:from-white dark:via-blue-300 dark:to-white pb-2">
            Desarrollador Full Stack <br /> & Creador Digital
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Construyendo experiencias web modernas, escalables y visualmente impactantes con las últimas tecnologías.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-6">
            <Link 
              href="/projects" 
              className="group px-8 py-4 rounded-full bg-blue-600 text-white font-semibold text-lg hover:bg-blue-700 transition-all hover:scale-105 shadow-lg shadow-blue-500/25 flex items-center justify-center gap-2"
            >
              Ver Proyectos <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              href="/contact" 
              className="px-8 py-4 rounded-full border border-gray-300 dark:border-gray-700 font-semibold text-lg bg-white/50 dark:bg-black/20 backdrop-blur-sm hover:bg-gray-50 dark:hover:bg-gray-800 transition-all hover:scale-105"
            >
              Contactar
            </Link>
          </div>

          <div className="flex justify-center gap-8 pt-12 opacity-80">
            <a href="https://github.com/Avilarc" target="_blank" className="transform hover:scale-110 transition-transform text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white">
              <Github size={28} />
            </a>
            <a href="https://www.linkedin.com/in/antonio-villegas-arcos-b45bb2182/" target="_blank" className="transform hover:scale-110 transition-transform text-gray-600 dark:text-gray-400 hover:text-blue-600">
              <Linkedin size={28} />
            </a>
            <a href="mailto:nonoavawork@gmail.com" className="transform hover:scale-110 transition-transform text-gray-600 dark:text-gray-400 hover:text-red-500">
              <Mail size={28} />
            </a>
          </div>
        </MotionWrapper>
      </section>

      {/* Featured Projects Preview */}
      <section className="w-full py-20 px-4">
        <MotionWrapper className="max-w-6xl mx-auto" delay={0.2}>
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">Proyectos Destacados</h2>
              <p className="text-gray-500 dark:text-gray-400 mt-2">Una selección de mis mejores trabajos</p>
            </div>
            <Link href="/projects" className="hidden sm:flex text-blue-600 hover:text-blue-700 font-medium items-center gap-1 hover:gap-2 transition-all">
              Ver todos <ArrowRight size={16} />
            </Link>
          </div>
          
          {featuredProjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProjects.map((repo, index) => (
                <MotionWrapper key={repo.id} delay={index * 0.1}>
                  <a 
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block h-full bg-white dark:bg-zinc-900/40 backdrop-blur-md rounded-2xl border border-gray-200 dark:border-white/10 p-6 hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300 hover:-translate-y-1"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-blue-500 transition-colors truncate w-full">
                        {repo.name}
                      </h3>
                      <ArrowRight size={18} className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all text-blue-500" />
                    </div>
                    
                    <p className="text-gray-600 dark:text-gray-400 mb-6 line-clamp-3 text-sm leading-relaxed">
                      {repo.description || "Sin descripción disponible."}
                    </p>
                    
                    <div className="flex items-center justify-between text-sm text-gray-500 mt-auto pt-4 border-t border-gray-100 dark:border-white/5">
                      <div className="flex items-center gap-4">
                        {repo.language && (
                          <span className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-gray-100 dark:bg-white/5 text-xs font-medium">
                            <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                            {repo.language}
                          </span>
                        )}
                        <span className="flex items-center gap-1 text-xs">
                          <Star size={14} className="text-yellow-500 fill-yellow-500" /> {repo.stargazers_count}
                        </span>
                      </div>
                    </div>
                  </a>
                </MotionWrapper>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-gray-50 dark:bg-white/5 rounded-2xl border border-dashed border-gray-300 dark:border-gray-700">
              <p className="text-gray-500 mb-2 font-medium">No se encontraron proyectos destacados.</p>
              <p className="text-sm text-gray-400">
                Añade el topic <code className="bg-gray-200 dark:bg-gray-800 px-1 py-0.5 rounded">featured</code> a tus repositorios en GitHub.
              </p>
            </div>
          )}
          
          <div className="mt-8 text-center sm:hidden">
             <Link href="/projects" className="inline-flex text-blue-600 font-medium items-center gap-1">
              Ver todos los proyectos <ArrowRight size={16} />
            </Link>
          </div>
        </MotionWrapper>
      </section>
    </div>
  );
}
