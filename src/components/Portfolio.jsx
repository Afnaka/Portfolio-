import React from "react";

const socialLinks = [
  { name: "GitHub", url: "https://github.com/your-username" },
  { name: "LinkedIn", url: "https://linkedin.com/in/your-username" },
  { name: "Twitter", url: "https://twitter.com/your-handle" },
];

const projects = [
    {
    id: 1,
    title: "FACE FINDER",
    description: "FaceFinder-Find yourself in photos helps users quickly find themselves in photos by scanning a QR code and using face recognition to retrieve matching images. It eliminates the need to manually browse through thousands of photos, making the process fast, efficient, and user-friendly.",
    tags: ["Flutter", "ML","Django"],
    github: "#",
    demo: "#",
  },
  {
    id: 2,
    title: "QUERY BOX",
    description: "Build a query-response platform enabling registered users to ask and answer questions,with filter to prevent irrelevant messages and enchance knowledge.",
    tags: ["React", "Node.js"],
    github: "#",
    demo: "#",
  },
  {
    id: 3,
    title: "TASK MANAGEMENT SYSTEM",
    description: "Designed and developed a web-based task management system .It allows assigning tasks with clear deadlines and tracking progress in real-time.he system improves team productivity by streamlining workflows and enhancing collaboration.Built with a focus on efficiency, usability, and effective project management.",
    tags: ["PHP", "HTML","CSS"],
    github: "#",
    demo: "#",
  },
];

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gray-900 text-gray-200">

      {/* HEADER */}
      <header className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">AFNA K.A</h1>

        <nav className="hidden md:flex items-center gap-6 text-sm">
          <a href="#about" className="hover:text-purple-400">About</a>
          <a href="#projects" className="hover:text-purple-400">Projects</a>
          <a href="#skills" className="hover:text-purple-400">Skills</a>
          <a href="#contact" className="hover:text-purple-400">Contact</a>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto px-6 pb-16">

        {/* HERO */}
        <section className="mt-6 p-8 bg-gray-800 rounded-xl shadow-lg">
          <h2 className="text-3xl font-bold mb-3">Hi, I'm Afna — MCA Student</h2>
          <p className="text-gray-400 mb-6">
            I build things, break things, and sometimes create things that break  things — and through that constant cycle of experimenting and learning, I’m growing into a better developer every day.
          </p>

          <div className="flex gap-4">
            <a href="#projects" className="px-4 py-2 bg-purple-600 rounded hover:bg-purple-700">
              View Projects
            </a>
            <a href="#contact" className="px-4 py-2 border rounded hover:bg-gray-700">
              Contact
            </a>
          </div>

          
        </section>

        {/* ABOUT */}
        <section id="about" className="mt-10 p-6 bg-gray-800 rounded-xl shadow">
          <h3 className="text-2xl font-semibold mb-3">About me</h3>
          <p className="text-gray-400">
            As an MCA student, I’m passionate about software development, 
            clean design, and solving problems through thoughtful logic and creativity.
             I’m constantly exploring new technologies, experimenting with ideas, and improving 
             my technical and analytical skills. I enjoy breaking down complex problems, understanding how things work,
              and building solutions that are efficient, meaningful, and well-designed.
          </p>
        </section>

       
        <section id="projects" className="mt-10">
  <h3 className="text-2xl font-semibold mb-4">Projects</h3>

  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
    {projects.slice(0, 3).map((p) => (
      <div key={p.id} className="p-6 bg-gray-800 rounded-xl shadow">
        <h4 className="text-lg font-semibold">{p.title}</h4>
        <p className="text-gray-400 text-sm mt-2">{p.description}</p>

        <div className="flex flex-wrap gap-2 mt-3">
          {p.tags.map((t) => (
            <span key={t} className="text-xs px-2 py-1 bg-gray-700 rounded">
              {t}
            </span>
          ))}
        </div>

        
      </div>
    ))}
  </div>
</section>

        {/* SKILLS */}
        <section id="skills" className="mt-10 p-6 bg-gray-800 rounded-xl shadow">
          <h3 className="text-2xl font-semibold mb-4">Skills</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
            {["Flutter", "Python", "Node.js", "Tailwind", "MongoDB", "php", "Java", "JavaScript","React","Git"].map(
              (skill) => (
                <div key={skill} className="p-3 bg-gray-700 rounded text-center">
                  {skill}
                </div>
              )
            )}
          </div>
        </section>

       
        <section id="contact" className="mt-10 p-6 bg-gray-800 rounded-xl shadow">
  <h3 className="text-2xl font-semibold mb-6">Contact</h3>

  <p className="text-gray-400 mb-4">
    Feel free to reach out for projects, collaborations, or opportunities.
  </p>

  <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6 text-center text-gray-300">
    <div className="p-4 bg-gray-700 rounded">
      <h4 className="font-semibold mb-1">Email</h4>
      <a href="afnaka.a2@gmail.com" className="hover:text-purple-400">afnaka.a2@gmail.com</a>
    </div>
    <div className="p-4 bg-gray-700 rounded">
      <h4 className="font-semibold mb-1">Phone</h4>
      <span>+91 6235966336</span>
    </div>
    <div className="p-4 bg-gray-700 rounded">
      <h4 className="font-semibold mb-1">GitHub</h4>
      <a href="https://github.com/Afnaka" target="_blank" className="hover:text-purple-400">github.com/Afnaka</a>
    </div>
    <div className="p-4 bg-gray-700 rounded">
      <h4 className="font-semibold mb-1">LinkedIn</h4>
      <a href="https://www.linkedin.com/in/afna-ka" target="_blank" className="hover:text-purple-400">linkedin.com/in/Afna-ka</a>
    </div>
  </div>
</section>
      </main>

      {/* FOOTER */}
      <footer className="py-6 border-t border-gray-700 text-center text-gray-400">
        © {new Date().getFullYear()} Afna K.A — Built with React & Tailwind
      </footer>
    </div>
  );
}
