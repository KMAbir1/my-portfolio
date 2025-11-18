export default function Hero() {
  return (
    <section
      id="home"
      className="h-screen flex flex-col justify-center items-center text-center bg-gradient-to-br from-blue-900 via-gray-900 to-black"
    >
      {/* Header/Navbar */}
      <header className="w-full flex justify-between items-center p-6 bg-black/50 backdrop-blur-md fixed top-0 left-0 z-50">
        <h1 className="text-2xl font-bold text-white">K.M Abir</h1>
        <nav>
          <ul className="flex gap-6 text-white">
            <li><a href="#home" className="hover:text-blue-400 transition">Home</a></li>
            <li><a href="#about" className="hover:text-blue-400 transition">About Me</a></li>
            <li><a href="#projects" className="hover:text-blue-400 transition">Projects</a></li>
            <li><a href="#contact" className="hover:text-blue-400 transition">Contact</a></li>
          </ul>
        </nav>
      </header>

      {/* Hero Content */}
      <div className="flex flex-col justify-center items-center mt-24">
        <img
          src="public/1763362991538.jpg"
          alt="K.M Abir"
          className="w-40 h-40 rounded-full mb-6 border-4 border-blue-400 object-cover hover:scale-105 transition-transform"
        />
        <h2 className="text-4xl md:text-5xl font-bold mb-3 text-white drop-shadow-lg">
          Hi, I'm <span className="text-blue-400">K.M Abir</span>
        </h2>
        <h3 className="text-xl md:text-2xl text-gray-300 mb-4">
          A Junior Front-End Web Developer
        </h3>
        <p className="text-gray-400 max-w-xl px-4 mb-6">
          I'm a student of Diploma in Computer Science and Technology. I love to learn and build
          creative web experiences using modern technologies.
        </p>
        <a
          href="#projects"
          className="mt-6 px-6 py-3 bg-blue-500 hover:bg-blue-600 rounded-md transition"
        >
          View My Work
        </a>
      </div>
    </section>
  );
}

