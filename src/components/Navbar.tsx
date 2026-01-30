"use client";

import Link from 'next/link';
import { Menu, X, Github, Linkedin, Twitter } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="fixed w-full bg-white/70 dark:bg-black/70 backdrop-blur-xl z-50 border-b border-gray-200/50 dark:border-white/10 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0">
            <Link href="/" className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 hover:opacity-80 transition-opacity">
              Antonio VA
            </Link>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-1">
              <Link href="/" className="hover:text-blue-600 dark:hover:text-blue-400 px-3 py-2 rounded-full text-sm font-medium transition-all hover:bg-gray-100/50 dark:hover:bg-white/5">
                Inicio
              </Link>
              <Link href="/projects" className="hover:text-blue-600 dark:hover:text-blue-400 px-3 py-2 rounded-full text-sm font-medium transition-all hover:bg-gray-100/50 dark:hover:bg-white/5">
                Proyectos
              </Link>
              <Link href="/about" className="hover:text-blue-600 dark:hover:text-blue-400 px-3 py-2 rounded-full text-sm font-medium transition-all hover:bg-gray-100/50 dark:hover:bg-white/5">
                Sobre mí
              </Link>
              <Link href="/contact" className="ml-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full text-sm font-medium transition-all hover:shadow-lg hover:shadow-blue-500/25">
                Contacto
              </Link>
            </div>
          </div>

          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 dark:text-gray-200 hover:text-blue-600 focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-white dark:bg-black border-b border-gray-100 dark:border-gray-800">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link href="/" className="block hover:text-blue-600 px-3 py-2 rounded-md text-base font-medium" onClick={toggleMenu}>
              Inicio
            </Link>
            <Link href="/projects" className="block hover:text-blue-600 px-3 py-2 rounded-md text-base font-medium" onClick={toggleMenu}>
              Proyectos
            </Link>
            <Link href="/about" className="block hover:text-blue-600 px-3 py-2 rounded-md text-base font-medium" onClick={toggleMenu}>
              Sobre mí
            </Link>
            <Link href="/contact" className="block hover:text-blue-600 px-3 py-2 rounded-md text-base font-medium" onClick={toggleMenu}>
              Contacto
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
