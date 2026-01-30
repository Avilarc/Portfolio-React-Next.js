"use client";

import { useEffect, useState } from "react";

export default function Background() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Fondo base oscuro/claro */}
      <div className="absolute inset-0 bg-white dark:bg-[#0a0a0a] transition-colors duration-300"></div>
      
      {/* Gradientes animados (blobs) */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-400/20 dark:bg-blue-600/10 blur-[120px] animate-pulse-slow"></div>
      <div className="absolute top-[20%] right-[-5%] w-[30%] h-[30%] rounded-full bg-purple-400/20 dark:bg-purple-600/10 blur-[100px] animate-float"></div>
      <div className="absolute bottom-[-10%] left-[20%] w-[35%] h-[35%] rounded-full bg-cyan-400/20 dark:bg-cyan-600/10 blur-[120px] animate-pulse-slower"></div>
      
      {/* Grid Pattern sutil */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))] opacity-20 dark:opacity-10"></div>
    </div>
  );
}
