"use client";

import { useActionState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle } from 'lucide-react';
import { sendEmail } from '../actions/sendEmail';
import MotionWrapper from '@/components/MotionWrapper';

const initialState = {
  success: false,
  message: '',
};

export default function ContactPage() {
  const [state, formAction, isPending] = useActionState(sendEmail, initialState);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <MotionWrapper className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">Contacto</h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          ¿Tienes alguna pregunta, propuesta o simplemente quieres saludar? No dudes en escribirme.
        </p>
      </MotionWrapper>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
        {/* Contact Info */}
        <MotionWrapper delay={0.2} className="space-y-8">
          <div className="bg-white/60 dark:bg-zinc-900/40 backdrop-blur-md rounded-2xl p-8 shadow-sm border border-gray-200/50 dark:border-white/10 hover:shadow-lg transition-all duration-300">
            <h2 className="text-2xl font-bold mb-8 text-gray-900 dark:text-white">Información de contacto</h2>
            <div className="space-y-8">
              <div className="flex items-start group">
                <div className="bg-blue-100 dark:bg-blue-900/30 p-4 rounded-2xl mr-5 group-hover:scale-110 transition-transform duration-300">
                  <Mail className="text-blue-600 dark:text-blue-400" size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white text-lg">Email</h3>
                  <p className="text-gray-600 dark:text-gray-400 mt-1">
                    <a href="mailto:nonoavawork@gmail.com" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                      nonoavawork@gmail.com
                    </a>
                  </p>
                </div>
              </div>
              
              <div className="flex items-start group">
                <div className="bg-purple-100 dark:bg-purple-900/30 p-4 rounded-2xl mr-5 group-hover:scale-110 transition-transform duration-300">
                  <MapPin className="text-purple-600 dark:text-purple-400" size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white text-lg">Ubicación</h3>
                  <p className="text-gray-600 dark:text-gray-400 mt-1">
                    Granada, España
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/10 dark:to-purple-900/10 p-8 rounded-2xl border border-blue-100 dark:border-white/5 relative overflow-hidden">
            <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl"></div>
            <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white relative z-10">¿Buscas colaboración?</h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4 relative z-10">
              Estoy disponible para proyectos freelance y oportunidades de trabajo a tiempo completo. ¡Hablemos sobre tu próximo proyecto!
            </p>
          </div>
        </MotionWrapper>

        {/* Contact Form */}
        <MotionWrapper delay={0.4} className="bg-white/60 dark:bg-zinc-900/40 backdrop-blur-md rounded-2xl shadow-lg border border-gray-200/50 dark:border-white/10 p-8 md:p-10">
          <h2 className="text-2xl font-bold mb-8 text-gray-900 dark:text-white">Envíame un mensaje</h2>
          
          <form action={formAction} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="name" className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                  Nombre
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white/50 dark:bg-black/20 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-200"
                  placeholder="Tu nombre"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white/50 dark:bg-black/20 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-200"
                  placeholder="tucorreo@ejemplo.com"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="subject" className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                Asunto
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                required
                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white/50 dark:bg-black/20 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-200"
                placeholder="¿Sobre qué quieres hablar?"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="message" className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                Mensaje
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white/50 dark:bg-black/20 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-200 resize-none"
                placeholder="Cuéntame los detalles..."
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={isPending}
              className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold text-lg hover:shadow-lg hover:shadow-blue-500/25 transform hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isPending ? (
                <>Enviando...</>
              ) : (
                <>
                  Enviar Mensaje <Send size={20} />
                </>
              )}
            </button>

            {state?.success && (
              <div className="p-4 rounded-xl bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300 flex items-center gap-3 animate-in fade-in slide-in-from-bottom-2">
                <CheckCircle size={20} className="shrink-0" />
                <p>{state.message}</p>
              </div>
            )}

            {state?.success === false && state?.message && (
              <div className="p-4 rounded-xl bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 flex items-center gap-3 animate-in fade-in slide-in-from-bottom-2">
                <AlertCircle size={20} className="shrink-0" />
                <p>{state.message}</p>
              </div>
            )}
          </form>
        </MotionWrapper>
      </div>
    </div>
  );
}
