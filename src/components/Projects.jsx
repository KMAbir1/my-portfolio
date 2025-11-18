import { FaGithub } from "react-icons/fa";

export default function Projects() {
  const projects = [
    {
      name: "Weather Project",
      desc: "A responsive weather app built with React & TailwindCSS using real-time API data.",
      image: "/public/eduard-pretsi-tXP7S07hDaY-unsplash.jpg",
      link: "https://github.com/KMAbir1/WEATHER-APP.git",
    },
    {
      name: "Bodyshop Project",
      desc: "My Bodyshop project built with HTML & TailwindCSS.",
      image: "/public/eduard-pretsi-tXP7S07hDaY-unsplash.jpg",
      link: "https://kmabir1.github.io/project3/",
    },
    // New Projects
    {
      name: "Grid project",
      desc: "A modern responsive portfolio website built with HTML, CSS, and Framer Motion.",
      image: "/public/eduard-pretsi-tXP7S07hDaY-unsplash.jpg",
      link: " https://kmabir1.github.io/project0/",
    },
    {
      name: "E-commerce UI",
      desc: "A clean and minimal e-commerce front-end UI design using React & TailwindCSS.",
      image: "/public/eduard-pretsi-tXP7S07hDaY-unsplash.jpg",
      link: "https://github.com/KMAbir1/e-commerce-project.git",
    },
  ];

  return (
    <section
      id="projects"
      className="py-20 px-8 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-center"
    >
      <h2 className="text-3xl font-bold mb-10 text-blue-400 drop-shadow-lg">My Projects</h2>

      <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-gray-800 rounded-xl overflow-hidden shadow-xl border border-gray-700 hover:border-blue-500 hover:shadow-blue-500/30 transition-all duration-300"
          >
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="block group"
            >
              <div className="overflow-hidden">
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="p-6 text-left">
                <h3 className="text-xl font-semibold mb-2 text-blue-300 group-hover:text-blue-400 transition">
                  {project.name}
                </h3>
                <p className="text-gray-400 mb-4">{project.desc}</p>

                <div className="flex items-center text-blue-400 group-hover:text-blue-500 transition">
                  <FaGithub className="mr-2" />
                  <span className="text-sm">View on GitHub</span>
                </div>
              </div>
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

