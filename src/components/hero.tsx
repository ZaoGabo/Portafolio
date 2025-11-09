import { useState, useEffect, useRef } from "react";

const phrases = ["Estudiante de Ingeniería de Sistemas", "Desarrollador de Software"];

export function Hero() {
  const [displayedText, setDisplayedText] = useState("");
  const [opacity, setOpacity] = useState(1);
  const [isVisible, setIsVisible] = useState(false);
  const currentPhraseIndexRef = useRef(0);
  const currentCharIndexRef = useRef(0);

  useEffect(() => {
    // Animación de entrada para el hero
    setIsVisible(true);
    
    let timeoutId: NodeJS.Timeout;

    const typeText = () => {
      if (currentCharIndexRef.current <= phrases[currentPhraseIndexRef.current].length) {
        setDisplayedText(phrases[currentPhraseIndexRef.current].slice(0, currentCharIndexRef.current));
        currentCharIndexRef.current++;
        timeoutId = setTimeout(typeText, 100);
      } else {
        // Cuando termine de escribir, esperar 2 segundos, hacer fade out
        timeoutId = setTimeout(() => {
          setOpacity(0);
          timeoutId = setTimeout(() => {
            // Cambiar a la siguiente frase
            currentPhraseIndexRef.current = (currentPhraseIndexRef.current + 1) % 2;
            currentCharIndexRef.current = 0;
            setDisplayedText("");
            setOpacity(1);
            // Empezar a escribir la nueva frase
            setTimeout(typeText, 100);
          }, 300);
        }, 2000);
      }
    };

    // Esperar un poco antes de empezar a escribir
    timeoutId = setTimeout(() => {
      typeText();
    }, 500);

    return () => {
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, []);

  return (
    <section id="inicio" className={`min-h-screen flex items-center justify-center px-4 sm:px-6 py-20 pt-32 sm:pt-20 transition-all duration-1000 ${
      isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
    }`}>
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-20 items-center">
        {/* Columna izquierda - Información */}
        <div className="space-y-6 sm:space-y-8 animate-fade-up text-center lg:text-left">
          <div className="space-y-3 sm:space-y-4">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight transform transition-all duration-700 hover:scale-105 text-gray-900 dark:text-white">
              Hola, soy{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-900 dark:from-blue-400 to-gray-600 dark:to-purple-400 animate-pulse">
                ZaoGabo
              </span>
            </h1>

            <div className="relative animate-fade-up-delay-200 flex justify-center lg:justify-start">
              <div
                className="text-xl sm:text-2xl md:text-3xl font-mono font-bold text-gray-900 dark:text-white bg-gradient-to-r from-gray-50 dark:from-gray-800 to-gray-100 dark:to-gray-900 px-3 py-2 sm:px-4 sm:py-3 md:px-6 md:py-4 rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm transition-opacity duration-300 inline-block whitespace-nowrap"
                style={{ opacity }}
              >
                {displayedText}
                <span className="animate-pulse text-blue-600">|</span>
              </div>
            </div>
          </div>

          <p className="text-base sm:text-lg lg:text-xl text-gray-700 dark:text-gray-200 leading-relaxed max-w-xl mx-auto lg:mx-0 font-light tracking-wide transform transition-all duration-700 hover:translate-x-2 hover:text-gray-900 dark:hover:text-white">
            Soy estudiante de <span className="font-semibold text-gray-900 dark:text-white bg-gradient-to-r from-gray-100 dark:from-gray-800 to-transparent px-2 py-1 rounded">Ingeniería de Sistemas</span> y desarrollador web. Me
            apasiona crear, aprender y llevar mis ideas a la realidad a través
            de la programación y creatividad.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 animate-fade-up-delay-400 justify-center lg:justify-start">
            <a 
              href="https://instagram.com/ZaoGabo"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white border-2 border-black text-black px-6 py-3 sm:px-8 sm:py-4 rounded-full flex items-center justify-center gap-2 sm:gap-3 hover:bg-black hover:text-white hover:scale-105 hover:rotate-1 transition-all duration-300 shadow-lg hover:shadow-2xl cursor-pointer text-sm sm:text-base"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="group-hover:translate-x-1 transition-transform"
              >
                <path d="M5 12h14" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
              <span className="font-medium">Contacto</span>
            </a>
            <a 
              href="/cv.pdf" 
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-black text-white px-6 py-3 sm:px-8 sm:py-4 rounded-full flex items-center justify-center gap-2 sm:gap-3 hover:bg-gray-800 hover:scale-105 hover:rotate-1 transition-all duration-300 shadow-lg hover:shadow-2xl cursor-pointer text-sm sm:text-base"
            >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="group-hover:translate-y-1 transition-transform"
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            <span className="font-medium">Descargar CV</span>
          </a>
          </div>

          <div className="border-t border-gray-200 pt-6 sm:pt-8 transform transition-all duration-500 hover:border-gray-300">
            <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 mb-3 tracking-widest uppercase hover:text-gray-900 dark:hover:text-white transition-colors duration-300 text-center lg:text-left">
              Sígueme
            </p>
            <div className="flex gap-4 justify-center lg:justify-start">
              <a
                href="https://instagram.com/ZaoGabo"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-pink-500 transition-all hover:scale-125 hover:rotate-12 transform duration-300"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
              <a
                href="https://x.com/ZaoGaboo"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-gray-900 transition-all hover:scale-125 hover:rotate-12 transform duration-300"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="https://github.com/ZaoGabo"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-gray-900 transition-all hover:scale-125 hover:rotate-12 transform duration-300"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Columna derecha - Imagen */}
        <div className="flex justify-center lg:justify-end animate-fade-up-delay-600">
          <div className="group relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[32rem] lg:h-[32rem] xl:w-[36rem] xl:h-[36rem]">
            <div className="absolute inset-0 bg-gradient-to-br from-gray-100 via-gray-50 to-gray-200 rounded-3xl shadow-2xl transform group-hover:scale-105 transition-transform duration-300 border border-gray-100" />
            <div className="absolute inset-3 sm:inset-4 rounded-2xl overflow-hidden pointer-events-none">
              <img
                src="/me.jpg"
                alt="ZaoGabo"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
