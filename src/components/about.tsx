import { useState, useEffect, useRef } from "react";
import { aboutData } from "../data/portfolio";

export function About() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="acerca"
      className={`min-h-screen flex items-center justify-center px-6 py-20 bg-gray-50 dark:bg-gray-900 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
    >
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="flex justify-center lg:justify-start animate-fade-up">
          <div className="w-96 h-[32rem] lg:w-[30rem] lg:h-[40rem] overflow-hidden rounded-3xl shadow-2xl">
            <img
              src={aboutData.image}
              alt={aboutData.name}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>

        <div className="space-y-8">
          <div className="transform transition-all duration-700 ease-out hover:scale-105"
            style={{
              animation: isVisible ? 'fadeUp 0.8s ease-out 0.3s forwards' : 'none',
              opacity: 0
            }}>
            <h2 className="text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-4">
              Acerca de{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-900 dark:from-white to-gray-600 dark:to-gray-300 animate-pulse">
                Mí
              </span>
            </h2>
          </div>

          <div className="transform transition-all duration-700 ease-out hover:translate-x-2"
            style={{
              animation: isVisible ? 'fadeUp 0.8s ease-out 0.4s forwards' : 'none',
              opacity: 0
            }}>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
              {aboutData.name}
            </h3>
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              {aboutData.description}
            </p>
          </div>

          <div className="transform transition-all duration-700 ease-out hover:translate-x-2"
            style={{
              animation: isVisible ? 'fadeUp 0.8s ease-out 0.5s forwards' : 'none',
              opacity: 0
            }}>
            <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
              <span className="inline-block w-1 h-6 bg-gray-900 dark:bg-white rounded-full animate-pulse" /> Educación
            </h4>
            <div className="space-y-2 text-gray-600 dark:text-gray-300">
              <p className="hover:text-gray-900 transition-colors">
                <span className="font-semibold">
                  {aboutData.education.university}
                </span>
              </p>
              <p className="text-sm hover:text-gray-900 transition-colors">{aboutData.education.degree}</p>
              <p className="text-sm hover:text-gray-900 transition-colors">{aboutData.education.status}</p>
            </div>
          </div>

          <div className="transform transition-all duration-700 ease-out hover:translate-x-2"
            style={{
              animation: isVisible ? 'fadeUp 0.8s ease-out 0.6s forwards' : 'none',
              opacity: 0
            }}>
            <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
              <span className="inline-block w-1 h-6 bg-gray-900 dark:bg-white rounded-full animate-pulse" /> Intereses
            </h4>
            <div className="space-y-2 text-gray-600 dark:text-gray-300">
              {aboutData.interests.map((interest, index) => (
                <p key={index} className="hover:text-gray-900 transition-colors">
                  {interest}
                </p>
              ))}
            </div>
          </div>


        </div>
      </div>
    </section>
  );
}
