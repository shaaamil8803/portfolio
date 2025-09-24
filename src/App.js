import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Sun, Moon } from "lucide-react";
import fabricationImg from "./assets/fabrication.png";
import tennisImg from "./assets/tennis.png";
import techovaImg from "./assets/techova.png";
import freelancePortfolioImg from "./assets/freelance-portfolio.png";
import freelanceBusinessImg from "./assets/freelance-business.png";
import ecommerceImg from "./assets/ecommerce.png";


// Single-file React + Tailwind portfolio component
// Usage: Place this file in a React project (create-react-app / Vite).
// Tailwind CSS must be configured in the project. Framer Motion and lucide-react should be installed.

export default function Portfolio() {
  const [theme, setTheme] = useState(() =>
    typeof window !== "undefined"
      ? localStorage.getItem("theme") || "dark"
      : "dark"
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  const projects = [
    {
      id: 1,
      title: "Fabrication Company Website",
      stack: ["HTML", "CSS", "JavaScript"],
      desc: "Clean corporate landing site showcasing services, contact and gallery.",
      img: "/projects/fabrication.png",
    },
    {
      id: 2,
      title: "Tennis Ball Manufacturing Website",
      stack: ["React", "Tailwind CSS"],
      desc: "Product pages, manufacturing process, and responsive catalog.",
      img: "/projects/tennis.png",
    },
    {
      id: 3,
      title: "Techova Company Website",
      stack: ["React", "Tailwind CSS"],
      desc: "Modern corporate site with animated components and case studies.",
      img: "/projects/techova.png",
    },
    {
      id: 4,
      title: "Freelance Portfolio Website",
      stack: ["HTML", "CSS", "JavaScript"],
      desc: "Personal portfolio to show freelance projects and contact methods.",
      img: "/projects/freelance-portfolio.png",
    },
    {
      id: 5,
      title: "Freelance Business Website",
      stack: ["WordPress", "Elementor", "PHP"],
      desc: "Business site built on WordPress with Elementor and custom PHP tweaks.",
      img: "/projects/freelance-business.png",
    },
    {
      id: 6,
      title: "E-commerce Website",
      stack: ["WordPress", "WooCommerce", "PHP", "MySQL"],
      desc: "Full-featured e-commerce site with product management and payment setup.",
      img: "/projects/ecommerce.png",
    },
  ];

  const skills = [
    { name: "Frontend (HTML/CSS/JS/React)", level: 90 },
    { name: "Backend (PHP/Node/Python)", level: 70 },
    { name: "WordPress / Elementor", level: 85 },
    { name: "Database (MySQL)", level: 70 },
    { name: "SEO Basics", level: 60 },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-500">
      <header className="max-w-6xl mx-auto p-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-pink-500 flex items-center justify-center text-white font-bold">MS</div>
          <div>
            <div className="text-lg font-semibold">Mohammed Shamil</div>
            <div className="text-sm opacity-70">Web Developer | Software Developer</div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label="Toggle theme"
            className="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-800 transition"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <a href="#projects" className="hover:underline">Projects</a>
            <a href="#skills" className="hover:underline">Skills</a>
            <a href="#contact" className="hover:underline">Contact</a>
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-6 space-y-16">
        {/* HERO */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
              Hi — I’m <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-pink-500">Mohammed Shamil</span>
            </h1>
            <p className="text-lg opacity-80">Building functional and visually appealing web solutions.</p>

            <div className="flex gap-4">
              <a href="#projects" className="px-5 py-2 rounded-md bg-indigo-600 text-white font-medium hover:opacity-90 shadow">View Projects</a>
              <a href="#contact" className="px-5 py-2 rounded-md border border-gray-300 dark:border-gray-700 font-medium">Contact Me</a>
            </div>

            <div className="mt-6 text-sm opacity-80">
              <strong>Specialties:</strong> React, Tailwind CSS, WordPress, PHP, MySQL, Responsive UI
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="w-full"
          >
            <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-lg bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700">
              {/* Replace with a screenshot or an interactive hero mock */}
              <div className="p-6 flex flex-col h-full justify-between">
                <div>
                  <div className="text-sm opacity-70">Featured</div>
                  <div className="mt-2 text-xl font-semibold">Selected Work & Highlights</div>
                </div>
                <div className="text-xs opacity-70">Clean, performant, and accessible interfaces for businesses and clients.</div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* ABOUT */}
        <section id="about" className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow">
          <div className="md:flex md:items-center md:justify-between gap-6">
            <div>
              <h2 className="text-2xl font-semibold">About Me</h2>
              <p className="mt-2 text-sm opacity-80 max-w-2xl">
                I’m a full-stack web developer focused on building fast, responsive, and user-friendly web applications. I work across the stack — crafting front-end experiences with React and Tailwind, and backend logic with PHP and databases like MySQL. I also build WordPress sites using Elementor when a CMS-based solution is a better fit.
              </p>
            </div>

            <div className="mt-4 md:mt-0 flex gap-4 items-center">
              <div className="text-sm">
                <div className="font-medium">Location</div>
                <div className="opacity-80">Dubai, UAE</div>
              </div>

              <div className="text-sm">
                <div className="font-medium">Availability</div>
                <div className="opacity-80">Open to opportunities</div>
              </div>
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold">Projects</h2>
            <div className="text-sm opacity-80">A curated selection of corporate and freelance work.</div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((p, idx) => (
              <motion.article
                key={p.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.06 }}
                className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow hover:shadow-lg transition transform hover:-translate-y-1"
              >
                <div className="aspect-[16/9] bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                  {/* Use real screenshots by replacing src with project img. For now a simple placeholder */}
                  <img src={p.img} alt={p.title} className="object-cover w-full h-full" onError={(e)=>{e.currentTarget.style.objectFit='contain'; e.currentTarget.src='/projects/placeholder.png'}} />
                </div>

                <div className="p-4 space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="font-semibold">{p.title}</div>
                      <div className="text-xs opacity-70 mt-1">{p.desc}</div>
                    </div>
                    <div className="text-xs opacity-60">#{p.id}</div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {p.stack.map((s) => (
                      <span key={s} className="text-xs px-2 py-1 rounded-full border border-gray-200 dark:border-gray-700 text-opacity-90">{s}</span>
                    ))}
                  </div>

                  <div className="flex items-center gap-3 justify-between">
                    <a href="#" className="text-sm font-medium opacity-90">Case study</a>
                    <div className="text-xs opacity-60">React • Tailwind</div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow">
          <h2 className="text-2xl font-semibold mb-4">Skills</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              {skills.map((s) => (
                <div key={s.name}>
                  <div className="flex justify-between text-sm font-medium mb-1">
                    <div>{s.name}</div>
                    <div className="opacity-80">{s.level}%</div>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
                    <div className="h-3 rounded-full transition-all" style={{ width: `${s.level}%`, background: "linear-gradient(90deg,#6366F1,#EC4899)" }} />
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="font-medium">Tools & Technologies</h3>
                <p className="text-sm opacity-80 mt-2">React, Tailwind CSS, HTML5, CSS3, JavaScript (ES6+), PHP, MySQL, WordPress, WooCommerce, Elementor, Git, Vercel/Netlify.</p>
              </div>

              <div>
                <h3 className="font-medium">Approach</h3>
                <p className="text-sm opacity-80 mt-2">I focus on creating fast-loading, accessible and mobile-friendly experiences. For corporate projects I prefer structured, component-driven React or WordPress depending on client needs.</p>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="rounded-2xl p-6 bg-white dark:bg-gray-800 shadow">
          <div className="md:flex md:items-center md:justify-between gap-6">
            <div className="max-w-xl">
              <h2 className="text-2xl font-semibold">Contact</h2>
              <p className="mt-2 text-sm opacity-80">Interested in working together? Fill out the form — I reply within a few business days.</p>

              <div className="mt-4 flex gap-3">
                <a href="https://github.com/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm">
                  <Github size={16} /> GitHub
                </a>
                <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm">
                  <Linkedin size={16} /> LinkedIn
                </a>
                <a href="mailto:your.email@example.com" className="inline-flex items-center gap-2 text-sm">
                  <Mail size={16} /> Email
                </a>
              </div>
            </div>

            <form className="mt-6 md:mt-0 w-full max-w-md bg-gray-50 dark:bg-gray-900 p-4 rounded-lg border border-gray-100 dark:border-gray-700">
              <label className="block text-sm">
                <div className="text-xs opacity-80 mb-1">Name</div>
                <input className="w-full rounded-md p-2 bg-transparent border border-gray-200 dark:border-gray-700" placeholder="Your name" />
              </label>

              <label className="block text-sm mt-3">
                <div className="text-xs opacity-80 mb-1">Email</div>
                <input className="w-full rounded-md p-2 bg-transparent border border-gray-200 dark:border-gray-700" placeholder="you@example.com" />
              </label>

              <label className="block text-sm mt-3">
                <div className="text-xs opacity-80 mb-1">Message</div>
                <textarea className="w-full rounded-md p-2 bg-transparent border border-gray-200 dark:border-gray-700" rows={4} placeholder="Tell me about your project..." />
              </label>

              <div className="mt-3 flex justify-end">
                <button type="button" className="px-4 py-2 rounded-md bg-indigo-600 text-white font-medium">Send</button>
              </div>
            </form>
          </div>
        </section>

        <footer className="py-8 text-center opacity-70 text-sm">© {new Date().getFullYear()} Mohammed Shamil — Web & Software Developer</footer>
      </main>
    </div>
  );
}
