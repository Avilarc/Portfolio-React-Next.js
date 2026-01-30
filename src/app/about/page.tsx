import Image from 'next/image';
import { Briefcase, Code, Calendar } from 'lucide-react';
import MotionWrapper from '@/components/MotionWrapper';

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-20">
      {/* Header / Intro */}
      <MotionWrapper className="flex flex-col md:flex-row gap-12 items-center mb-20">
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full opacity-75 group-hover:opacity-100 blur transition duration-1000 group-hover:duration-200"></div>
          <div className="w-48 h-48 relative flex-shrink-0 rounded-full overflow-hidden border-4 border-white dark:border-black shadow-2xl z-10">
             <Image
              src="/images/Foto.jpeg"
              alt="Foto de perfil"
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
          </div>
        </div>
        
        <div className="text-center md:text-left space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">Sobre mí</h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
            Hola, soy un desarrollador apasionado por crear soluciones web modernas y eficientes. 
            Me especializo en <span className="font-semibold text-blue-600 dark:text-blue-400">Frontend</span>, pero también tengo experiencia en Backend y bases de datos.
            Trabajo bien tanto en proyectos individuales como en equipos, siempre buscando la mejor forma de resolver problemas.
          </p>
        </div>
      </MotionWrapper>

      {/* Experience Section */}
      <MotionWrapper delay={0.2} className="mb-20">
        <h2 className="text-2xl font-bold mb-10 flex items-center gap-3">
          <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg text-blue-600 dark:text-blue-400">
            <Briefcase size={24} />
          </div>
          Experiencia Laboral
        </h2>
        
        <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-300 before:dark:via-gray-700 before:to-transparent">
          {/* Experience Item 1 */}
          <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
            <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white dark:border-zinc-900 bg-blue-500 group-[.is-active]:bg-emerald-500 text-slate-500 group-[.is-active]:text-emerald-50 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
               <div className="w-3 h-3 bg-white rounded-full"></div>
            </div>
            
            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm p-6 rounded-2xl border border-gray-100 dark:border-white/10 shadow-sm hover:shadow-lg transition-all duration-300">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-2">
                <h3 className="font-bold text-lg text-gray-900 dark:text-white">Desarrollador Web</h3>
                <time className="text-xs font-medium text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 px-2 py-1 rounded-full flex items-center gap-1 mt-1 sm:mt-0">
                  <Calendar size={12} /> 2024 - 2025
                </time>
              </div>
              <div className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-3">Wit Creativo</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                Desarrollando Webs para clientes en diferentes industrias, como e-commerce, landing pages y más.
                Utilizando sobretodo WordPress para crear sitios web funcionales y atractivos, maquetados con Elementor.
                Especialista en Ecommerce, con experiencia en WooCommerce y otras plataformas.
                Uso de JetEngine para crear funcionalidades avanzadas, como carritos de compra y pagos y gestión de inventario.
                Implementación de plugins y temas personalizados para mejorar la funcionalidad y el rendimiento.
                Creacion de sitios web a medida, adaptados a las necesidades específicas de cada cliente.
                Especialista en animaciones y transiciones para mejorar la interacción del usuario.
              </p>
            </div>
          </div>
          
          {/* Experience Item 2 */}
          <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
            <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white dark:border-zinc-900 bg-blue-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
              <div className="w-3 h-3 bg-white rounded-full"></div>
            </div>
            
            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm p-6 rounded-2xl border border-gray-100 dark:border-white/10 shadow-sm hover:shadow-lg transition-all duration-300">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-2">
                <h3 className="font-bold text-lg text-gray-900 dark:text-white">Profesor de Programación y Desarrollo Web</h3>
                <time className="text-xs font-medium text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-white/5 px-2 py-1 rounded-full flex items-center gap-1 mt-1 sm:mt-0">
                  <Calendar size={12} /> 2021 - 2024
                </time>
              </div>
              <div className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-3">MEP Euro Projects</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                Impartiendo clases de programación y desarrollo web a estudiantes de diferentes niveles.
                Orientando a los alumnos en el uso de tecnologías modernas y mejores prácticas de desarrollo.
                En las clases dabamos sobre todo clases de programación en JavaScript, HTML, CSS.
                También enseñamos sobre frameworks como React y Vue.js, y librerías como jQuery.
                Uso de CMS como WordPress para crear sitios web funcionales y atractivos.
                Para el backend, enseñamos sobre PHP, MySQL y XAMPP para la instalación y configuración del entorno de desarrollo.
                Las clases se realizaban en inglés, ya que el público objetivo es principalmente estudiantes de erasmus de otros países.
              </p>
            </div>
          </div>

          {/* Experience Item 3 */}
          <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
            <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white dark:border-zinc-900 bg-blue-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
              <div className="w-3 h-3 bg-white rounded-full"></div>
            </div>
            
            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm p-6 rounded-2xl border border-gray-100 dark:border-white/10 shadow-sm hover:shadow-lg transition-all duration-300">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-2">
                <h3 className="font-bold text-lg text-gray-900 dark:text-white">Técnico Informático</h3>
                <time className="text-xs font-medium text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-white/5 px-2 py-1 rounded-full flex items-center gap-1 mt-1 sm:mt-0">
                  <Calendar size={12} /> 2022
                </time>
              </div>
              <div className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-3">Herogra</div>
              <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                Practicas de soporte técnico en diferentes entornos operativos, como Windows, Linux y macOS.
                Mantenimiento y actualización de hardware y software.
                Configuración y optimización de redes.
                Solución de problemas de conectividad y rendimiento.
                Administracion de Servidores (Windows Server, Linux).
                Uso de herramientas como Active Directory, DNS, DHCP.
              </p>
            </div>
          </div>
        </div>
      </MotionWrapper>

      {/* Skills Section */}
      <MotionWrapper delay={0.4}>
        <h2 className="text-2xl font-bold mb-10 flex items-center gap-3">
          <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg text-purple-600 dark:text-purple-400">
            <Code size={24} />
          </div>
          Habilidades Técnicas
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm p-8 rounded-2xl border border-gray-100 dark:border-white/10 hover:shadow-lg transition-all duration-300">
            <h3 className="font-bold text-lg mb-6 text-blue-600 dark:text-blue-400 border-b border-gray-100 dark:border-white/10 pb-2">Frontend & CMS</h3>
            <div className="flex flex-wrap gap-2">
              {['React', 'Preact', 'Next.js', 'TypeScript', 'Tailwind CSS', 'HTML5', 'CSS3', 'JS Vanilla', 'jQuery', 'Bootstrap', 'Elementor', 'WordPress', 'WooCommerce', 'JetEngine','CSS Sass'].map(skill => (
                <span key={skill} className="px-3 py-1 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-lg text-sm text-gray-700 dark:text-gray-300 hover:border-blue-500 hover:text-blue-500 transition-colors cursor-default">
                  {skill}
                </span>
              ))}
            </div>
          </div>
          
          <div className="bg-white/50 dark:bg-zinc-900/50 backdrop-blur-sm p-8 rounded-2xl border border-gray-100 dark:border-white/10 hover:shadow-lg transition-all duration-300">
            <h3 className="font-bold text-lg mb-6 text-purple-600 dark:text-purple-400 border-b border-gray-100 dark:border-white/10 pb-2">Backend & Tools</h3>
            <div className="flex flex-wrap gap-2">
              {['Node.js', 'Git', 'Docker','PHP', 'MySQL', 'XAMPP', 'Laravel', 'MongoDB'].map(skill => (
                <span key={skill} className="px-3 py-1 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-lg text-sm text-gray-700 dark:text-gray-300 hover:border-purple-500 hover:text-purple-500 transition-colors cursor-default">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </MotionWrapper>
    </div>
  );
}