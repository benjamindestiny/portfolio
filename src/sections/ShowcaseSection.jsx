import { useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { projects } from "../constants"; // ✅ import from constants

gsap.registerPlugin(ScrollTrigger);

const AppShowcase = () => {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);
  const [selectedProject, setSelectedProject] = useState(null);

  useGSAP(() => {
    gsap.fromTo(
      sectionRef.current,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1.2, ease: "power2.out" }
    );

    cardsRef.current.forEach((card, index) => {
      gsap.fromTo(
        card,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          delay: index * 0.2,
          scrollTrigger: {
            trigger: card,
            start: "top 90%",
          },
        }
      );
    });
  }, []);

  return (
    <section
      id="portfolio"
      ref={sectionRef}
      className="w-full py-12 px-5 md:px-20 bg-[#0f0f0f] mt-30"
    >
      <h2 className="text-3xl md:text-5xl font-bold text-center text-white mb-14">
        🚀 My Projects
      </h2>

      {/* Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-10">
        {projects.map((project, index) => (
          <div
            key={index}
            ref={(el) => (cardsRef.current[index] = el)}
            onClick={() => setSelectedProject(project)}
            className="cursor-pointer bg-[#1a1a1a] rounded-2xl shadow-lg overflow-hidden hover:scale-105 transition-transform duration-300"
          >
            <div className="h-52 bg-black flex items-center justify-center">
              <img
                src={project.img}
                alt={project.title}
                className="h-full object-cover w-full"
              />
            </div>
            <div className="p-5">
              <h3 className="text-xl font-semibold text-white">
                {project.title}
              </h3>
              <p className="text-gray-400 text-sm mt-2">{project.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedProject && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex justify-center items-center z-50">
          <div className="bg-[#1a1a1a] rounded-2xl shadow-xl p-8 w-[90%] md:w-[600px] relative">
            {/* Close button */}
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white"
            >
              ✕
            </button>

            {/* Image */}
            <div className="h-60 rounded-lg overflow-hidden mb-6">
              <img
                src={selectedProject.img}
                alt={selectedProject.title}
                className="h-full w-full object-cover"
              />
            </div>

            {/* Content */}
            <h3 className="text-2xl font-bold text-white">
              {selectedProject.title}
            </h3>
            <p className="text-gray-400 mt-3">{selectedProject.desc}</p>

            {/* Links */}
            <div className="flex gap-4 mt-6">
              {selectedProject.live && (
                <a
                  href={selectedProject.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg transition"
                >
                  🔗 Live Demo
                </a>
              )}
              <a
                href={selectedProject.github}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-700 hover:bg-gray-800 text-white px-5 py-2 rounded-lg transition"
              >
                💻 Source Code
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default AppShowcase;
