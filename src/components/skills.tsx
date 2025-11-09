import { useState, useEffect, useRef } from "react";
import { Code2, Database, Wrench, Palette } from "lucide-react";

export function Skills() {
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

  const skillCategories = [
    {
      title: "Frontend",
      icon: <Code2 size={32} />,
      skills: [
        { name: "HTML", learning: false },
        { name: "CSS", learning: false },
        { name: "JavaScript", learning: false },
        { name: "React", learning: false },
        { name: "React Native", learning: true },
        { name: "Vite", learning: true },
        { name: "Tailwind", learning: false },
        { name: "Bootstrap", learning: false },
        { name: "Astro", learning: true }
      ],
      color: "from-blue-500 to-cyan-500"
    },
    {
      title: "Backend & Data",
      icon: <Database size={32} />,
      skills: [
        { name: "Python", learning: false },
        { name: "Java", learning: true },
        { name: "Flask", learning: true },
        { name: "PyTorch", learning: false },
        { name: "Streamlit", learning: false },
        { name: "SQL", learning: true }
      ],
      color: "from-green-500 to-emerald-500"
    },
    {
      title: "Herramientas",
      icon: <Wrench size={32} />,
      skills: [
        { name: "Git", learning: false },
        { name: "GitHub", learning: false },
        { name: "VS Code", learning: false },
        { name: "Android Studio", learning: true },
        { name: "JetBrains", learning: true },
        { name: "Windsurf", learning: true },
        { name: "npm", learning: false }
      ],
      color: "from-orange-500 to-red-500"
    },
    {
      title: "Diseño",
      icon: <Palette size={32} />,
      skills: [
        { name: "UI/UX", learning: true },
        { name: "Responsive Design", learning: false },
        { name: "Figma", learning: true },
        { name: "Google Stitch", learning: true }
      ],
      color: "from-purple-500 to-pink-500"
    }
  ];

  return (
    <section
      ref={sectionRef}
      id="skills"
      className={`min-h-screen flex items-center justify-center px-4 sm:px-6 py-20 bg-white dark:bg-gray-800 transition-all duration-1000 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
    >
      <div className="max-w-7xl w-full">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-3 sm:mb-4">
            Habilidades <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-900 dark:from-white to-gray-600 dark:to-gray-300">Técnicas</span>
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-4">
            Tecnologías y herramientas que domino
          </p>
          <div className="flex items-center justify-center gap-2 text-sm text-gray-500 dark:text-gray-400">
            <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
            <span>Actualmente aprendiendo</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={category.title}
              className={`bg-gray-50 dark:bg-gray-900 rounded-3xl p-6 sm:p-8 border border-gray-200 dark:border-gray-700 hover:border-gray-900 dark:hover:border-gray-500 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${categoryIndex * 0.1}s` }}
            >
              <div className={`w-16 h-16 bg-gradient-to-br ${category.color} rounded-2xl flex items-center justify-center text-white mb-6 mx-auto transform hover:scale-110 hover:rotate-3 transition-all duration-300`}>
                {category.icon}
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-4 text-center">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2 justify-center">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skill.name}
                    className={`relative px-3 py-1.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-full text-sm font-medium hover:bg-gray-900 hover:text-white hover:scale-105 transition-all duration-300 ${
                      isVisible ? "opacity-100 scale-100" : "opacity-0 scale-90"
                    } ${skill.learning ? "border-blue-300 dark:border-blue-500" : ""}`}
                    style={{ transitionDelay: `${categoryIndex * 0.1 + skillIndex * 0.05}s` }}
                  >
                    {skill.name}
                    {skill.learning && (
                      <span className="absolute -top-1 -right-1 w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                    )}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
