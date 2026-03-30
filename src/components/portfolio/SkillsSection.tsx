import { motion } from "framer-motion";
import { useState } from "react";

type Skill = { name: string; category: string };

const skills: Skill[] = [
  // Mobile
  { name: "Flutter", category: "Mobile" },
  { name: "Dart", category: "Mobile" },
  { name: "Android", category: "Mobile" },
  // Frontend
  { name: "React", category: "Frontend" },
  { name: "Next.js", category: "Frontend" },
  { name: "TypeScript", category: "Frontend" },
  { name: "JavaScript", category: "Frontend" },
  { name: "TailwindCSS", category: "Frontend" },
  { name: "HTML/CSS", category: "Frontend" },
  // Backend
  { name: "Node.js", category: "Backend" },
  { name: "Nest.js", category: "Backend" },
  { name: "REST API", category: "Backend" },
  { name: "Firebase", category: "Backend" },
  // Tools
  { name: "Git", category: "Tools" },
  { name: "GitHub", category: "Tools" },
  { name: "VS Code", category: "Tools" },
  { name: "Figma", category: "Tools" },
  { name: "Postman", category: "Tools" },
];

const categories = ["All", "Mobile", "Frontend", "Backend", "Tools"];

const SkillsSection = () => {
  const [activeTab, setActiveTab] = useState("All");

  const filteredSkills = activeTab === "All" ? skills : skills.filter((s) => s.category === activeTab);

  return (
    <section id="skills" className="py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="font-display text-3xl font-bold">
          <span className="text-gradient">Tech Stack</span>
        </h2>
        <p className="mt-2 text-muted-foreground">Technologies I work with daily.</p>

        {/* Tabs */}
        <div className="mt-8 flex flex-wrap gap-2">
          {categories.map((cat) => {
            const count = cat === "All" ? skills.length : skills.filter((s) => s.category === cat).length;
            return (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                  activeTab === cat
                    ? "bg-primary text-primary-foreground"
                    : "bg-card text-muted-foreground hover:text-foreground hover:bg-surface-hover"
                }`}
              >
                {cat}
                <span className="ml-1.5 text-xs opacity-70">{count}</span>
              </button>
            );
          })}
        </div>

        {/* Skills grid */}
        <motion.div layout className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {filteredSkills.map((skill, i) => (
            <motion.div
              key={skill.name}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ delay: i * 0.03 }}
              className="hover-lift flex items-center gap-3 rounded-lg border border-border bg-card p-3"
            >
              <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-md bg-primary/10 text-xs font-bold text-primary">
                {skill.name.slice(0, 2).toUpperCase()}
              </div>
              <span className="truncate text-sm font-medium text-foreground">{skill.name}</span>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default SkillsSection;
