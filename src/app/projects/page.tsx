import { getRepositories } from '@/lib/github';
import { Github, Star, ExternalLink, Calendar } from 'lucide-react';
import MotionWrapper from '@/components/MotionWrapper';

export default async function ProjectsPage() {
  const repos = await getRepositories();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <MotionWrapper className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">Mis Proyectos</h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          Explora una colección de mis repositorios públicos en GitHub, desde experimentos hasta aplicaciones completas.
        </p>
      </MotionWrapper>

      {repos.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {repos.map((repo, index) => (
            <MotionWrapper key={repo.id} delay={index * 0.1}>
              <div className="group h-full bg-white/70 dark:bg-zinc-900/40 backdrop-blur-md rounded-2xl border border-gray-200/50 dark:border-white/10 p-6 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300 hover:-translate-y-1 flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold truncate pr-2 w-full">
                    <a href={repo.html_url} target="_blank" rel="noopener noreferrer" className="text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {repo.name}
                    </a>
                  </h3>
                  <div className="flex items-center text-gray-500 dark:text-gray-400 text-sm bg-gray-100 dark:bg-white/5 px-2 py-1 rounded-md">
                    <Star size={14} className="mr-1 fill-yellow-500 text-yellow-500" />
                    {repo.stargazers_count}
                  </div>
                </div>
                
                <p className="text-gray-600 dark:text-gray-400 mb-6 flex-grow line-clamp-3 text-sm leading-relaxed">
                  {repo.description || "Sin descripción disponible."}
                </p>
                
                <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mt-auto pt-4 border-t border-gray-100 dark:border-white/5">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center bg-gray-100 dark:bg-white/5 px-2 py-1 rounded text-xs font-medium">
                      <div className={`w-2 h-2 rounded-full mr-1.5 ${getLanguageColor(repo.language)}`}></div>
                      {repo.language || 'N/A'}
                    </div>
                    <div className="flex items-center text-xs">
                      <Calendar size={12} className="mr-1" />
                      {new Date(repo.updated_at).toLocaleDateString()}
                    </div>
                  </div>
                </div>
                
                <div className="mt-5 pt-2">
                   <a 
                     href={repo.html_url} 
                     target="_blank" 
                     rel="noopener noreferrer"
                     className="inline-flex items-center justify-center w-full px-4 py-2 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 font-medium text-sm hover:bg-blue-100 dark:hover:bg-blue-900/40 transition-colors group/link"
                   >
                     Ver en GitHub <ExternalLink size={14} className="ml-2 group-hover/link:translate-x-1 transition-transform" />
                   </a>
                </div>
              </div>
            </MotionWrapper>
          ))}
        </div>
      ) : (
        <MotionWrapper delay={0.2} className="text-center text-gray-500 py-20 bg-gray-50 dark:bg-white/5 rounded-3xl border border-dashed border-gray-300 dark:border-gray-700">
          <Github size={64} className="mx-auto mb-6 opacity-30" />
          <p className="text-lg">No se pudieron cargar los repositorios o no hay repositorios públicos disponibles.</p>
        </MotionWrapper>
      )}
    </div>
  );
}

function getLanguageColor(language: string | null) {
  switch (language) {
    case 'TypeScript': return 'bg-blue-500';
    case 'JavaScript': return 'bg-yellow-400';
    case 'Python': return 'bg-green-500';
    case 'HTML': return 'bg-orange-500';
    case 'CSS': return 'bg-blue-400';
    case 'Rust': return 'bg-red-500';
    case 'Go': return 'bg-cyan-500';
    default: return 'bg-gray-400';
  }
}
