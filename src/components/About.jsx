export default function About() {
  return (
    <section id="about" className="py-20 px-8 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-center">
      <h2 className="text-3xl font-bold mb-8 text-blue-400 drop-shadow-lg">About Me</h2>

      <div className="max-w-3xl mx-auto text-gray-300 leading-relaxed">
        <p className="mb-6">
          Hi! I'm <span className="text-blue-400 font-semibold">K.M Abir</span>, 
          a passionate <span className="text-blue-300">Junior Front-End Web Developer</span>.  
          I’m currently pursuing my <span className="text-blue-300">Diploma in Computer Science & Technology (2025)</span>.
        </p>

        <p className="mb-6">
          I completed my <span className="text-blue-300">SSC in Commerce (2021)</span> and later discovered my love for web development. 
          I enjoy learning new technologies and crafting modern, responsive user interfaces.
        </p>

        <div className="mt-10">
          <h3 className="text-2xl font-semibold text-blue-400 mb-4">My Skills</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {["HTML", "CSS", "JavaScript", "TailwindCSS"].map((skill) => (
              <span
                key={skill}
                className="bg-gray-700 text-gray-200 px-5 py-2 rounded-md text-sm font-medium hover:bg-blue-500 hover:text-white transition"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-10">
          <h3 className="text-2xl font-semibold text-blue-400 mb-4">Projects</h3>
          <div className="space-y-3">
            <p>🔹 <span className="font-semibold text-blue-300">Portfolio Website</span> – My personal developer portfolio built with React & TailwindCSS.</p>
            <p>🔹 <span className="font-semibold text-blue-300">Next Project</span> – Coming soon...</p>
          </div>
        </div>
      </div>
    </section>
  );
}
