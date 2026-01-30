# Portfolio Personal

Este es un portafolio web moderno y responsivo desarrollado con las últimas tecnologías de desarrollo web. Diseñado para mostrar proyectos, experiencia y habilidades de una manera visualmente atractiva y funcional.

## 🚀 Tecnologías Utilizadas

Este proyecto está construido sobre un stack moderno y robusto:

*   **[Next.js 16](https://nextjs.org/)**: Framework de React para producción, utilizando el **App Router** para una navegación eficiente y Server Components.
*   **[React 19](https://react.dev/)**: Biblioteca para construir interfaces de usuario interactivas.
*   **[TypeScript](https://www.typescriptlang.org/)**: Superset de JavaScript que añade tipado estático para un código más seguro y mantenible.
*   **[Tailwind CSS 4](https://tailwindcss.com/)**: Framework de CSS *utility-first* para un diseño rápido, flexible y responsivo.
*   **[Framer Motion](https://www.framer.com/motion/)**: Biblioteca de animaciones potente para React, utilizada para transiciones suaves, efectos de entrada y gestos.
*   **[Lucide React](https://lucide.dev/)**: Colección de iconos vectoriales ligeros y consistentes.
*   **[Nodemailer](https://nodemailer.com/)**: Módulo para el envío de correos electrónicos desde el formulario de contacto (Server Actions).

## ✨ Características Principales

*   **Diseño Moderno (Glassmorphism)**: Interfaz limpia con efectos de desenfoque, transparencias y gradientes.
*   **Animaciones Fluidas**: Transiciones de página y apariciones escalonadas de elementos para una mejor experiencia de usuario.
*   **Integración con GitHub**: Obtención automática de repositorios destacados y datos de perfil utilizando la API de GitHub.
*   **Formulario de Contacto Funcional**: Envío de correos electrónicos directamente desde la aplicación sin necesidad de servicios de terceros externos.
*   **Modo Oscuro/Claro**: Diseño adaptativo que respeta la preferencia del sistema del usuario (implementado con clases de Tailwind).
*   **Totalmente Responsivo**: Adaptado perfectamente a dispositivos móviles, tablets y escritorio.

## 🛠️ Instalación y Configuración

Sigue estos pasos para ejecutar el proyecto en tu entorno local:

### 1. Clonar el repositorio

```bash
git clone <URL_DEL_REPOSITORIO>
cd portfolio-personal
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

Crea un archivo `.env.local` en la raíz del proyecto para configurar el envío de correos (necesario para el formulario de contacto):

```env
EMAIL_USER=tu_correo@gmail.com
EMAIL_PASS=tu_contraseña_de_aplicacion
```
*Nota: Para Gmail, necesitas generar una "Contraseña de aplicación" desde la configuración de seguridad de tu cuenta de Google.*

### 4. Ejecutar el servidor de desarrollo

```bash
npm run dev
```

Si estás en Windows y usas PowerShell, es posible que necesites permisos de ejecución:
```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass -Force; npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador para ver el resultado.

## 📦 Estructura del Proyecto

*   `src/app`: Rutas y páginas de la aplicación (Home, Projects, About, Contact).
*   `src/components`: Componentes reutilizables (Navbar, MotionWrapper, etc.).
*   `src/lib`: Utilidades y lógica de negocio (cliente de GitHub, configuración de email).
*   `public`: Archivos estáticos e imágenes.

## 🚀 Despliegue

La forma más sencilla de desplegar esta aplicación es utilizando la [Plataforma Vercel](https://vercel.com/), creada por los mismos autores de Next.js.
