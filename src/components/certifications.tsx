import { useState, useEffect, useRef } from "react";
import { Award, Download } from "lucide-react";

export function Certifications() {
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

  const certificates = [
    {
      title: "Microcredencial PUCE",
      issuer: "Pontificia Universidad Católica del Ecuador",
      image: "/certificates/certificate-594.png",
      file: "/certificates/certificate-594.png",
      type: "Universidad"
    },
    {
      title: "Network Technician Career Path",
      issuer: "Cisco Networking Academy",
      file: "/certificates/Network_Technician_Career_Path_certificate_gabogameryt193-gmail-com_d5926969-fd25-417f-93f1-fc64ea2a1be3.pdf",
      type: "Cisco"
    },
    {
      title: "Networking Basics",
      issuer: "Cisco Networking Academy",
      file: "/certificates/Networking_Basics_certificate_gabogameryt193-gmail-com_056233ff-a16c-4f33-bb9c-3042817d1c3c.pdf",
      type: "Cisco"
    },
    {
      title: "Network Addressing and Basic Troubleshooting",
      issuer: "Cisco Networking Academy",
      file: "/certificates/Network_Addressing_and_Basic_Troubleshooting_certificate_gabogameryt193-gmail-com_030b5b85-6eb4-4f12-b905-82fb0dafa9bc.pdf",
      type: "Cisco"
    },
    {
      title: "Networking Devices and Initial Configuration",
      issuer: "Cisco Networking Academy",
      file: "/certificates/Networking_Devices_and_Initial_Configuration_certificate_gabogameryt193-gmail-com_38dfebc7-4e65-44a7-a856-698082e60b67.pdf",
      type: "Cisco"
    },
    {
      title: "Network Support and Security",
      issuer: "Cisco Networking Academy",
      file: "/certificates/Network_Support_and_Security_certificate_gabogameryt193-gmail-com_91b426d9-e5fb-41c5-8815-ccb08540f896.pdf",
      type: "Cisco"
    },
    {
      title: "Operating Systems Basics",
      issuer: "Cisco Networking Academy",
      file: "/certificates/Operating_Systems_Basics_certificate_gabogameryt193-gmail-com_a85a117c-d555-48f6-ae81-f9dbe37688a2.pdf",
      type: "Cisco"
    }
  ];

  return (
    <section
      ref={sectionRef}
      id="certificaciones"
      className={`min-h-screen flex items-center justify-center px-4 sm:px-6 py-20 bg-gray-50 dark:bg-gray-900 transition-all duration-1000 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
    >
      <div className="max-w-7xl w-full">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-3 sm:mb-4">
            Certificaciones <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-900 dark:from-white to-gray-600 dark:to-gray-300">y Educación</span>
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Formación académica y certificaciones profesionales
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert, index) => (
            <div
              key={index}
              className={`group bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700 hover:border-gray-900 dark:hover:border-gray-500 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              <div className="mb-4 rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900">
                {cert.image ? (
                  <img 
                    src={cert.image} 
                    alt={cert.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <iframe 
                    src={`${cert.file}#toolbar=0&navpanes=0&scrollbar=0`}
                    className="w-full h-48 pointer-events-none"
                    title={cert.title}
                  />
                )}
              </div>
              
              <div className="flex items-start gap-3 mb-3">
                <div className="w-10 h-10 bg-gradient-to-br from-gray-900 to-gray-700 rounded-lg flex items-center justify-center text-white flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                  <Award size={20} />
                </div>
                <div className="flex-1">
                  <span className="inline-block px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs font-semibold rounded-full mb-2">
                    {cert.type}
                  </span>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1 group-hover:text-black dark:group-hover:text-gray-100 transition-colors">
                    {cert.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{cert.issuer}</p>
                </div>
              </div>

              <a
                href={cert.file}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 w-full flex items-center justify-center gap-2 px-4 py-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-lg hover:bg-black dark:hover:bg-gray-100 transition-all duration-300 group-hover:scale-105"
              >
                <Download size={16} />
                <span className="text-sm font-medium">Ver certificado</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
