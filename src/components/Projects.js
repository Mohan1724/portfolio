import { motion } from "framer-motion";

const projects = [
  {
    title: "Portfolio Website",
    desc: "A modern personal website built with React & Tailwind CSS.",
    link: "#",
  },
  {
    title: "ChatBot App",
    desc: "AI chatbot using Node.js & OpenAI API.",
    link: "#",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="p-10 bg-gray-100 text-gray-900">
      <h2 className="text-3xl font-bold text-center mb-8">Projects</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((p, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            className="bg-white shadow-md p-6 rounded-xl"
          >
            <h3 className="text-2xl font-semibold mb-2">{p.title}</h3>
            <p>{p.desc}</p>
            <a href={p.link} className="text-indigo-600 font-medium mt-3 inline-block">
              View Project →
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
