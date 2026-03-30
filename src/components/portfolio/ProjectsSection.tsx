import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import ecommerceImg from "@/assets/projects/PPDB.png";
import taskmanagerImg from "@/assets/projects/Spotify-clone.png";
import aichatImg from "@/assets/projects/Clinic-Ai.png";
import cmsImg from "@/assets/projects/saku wali.png";
import weatherImg from "@/assets/projects/sakusantri.png";
import socialapiImg from "@/assets/projects/khalify.png";

const projects = [
  {
    title: "PPDB Mobile",
    description: "Aplikasi mobile PPDB (Penerimaan Peserta Didik Baru) untuk pendaftaran siswa baru secara digital.",
    tech: ["Flutter", "Dart", "REST API"],
    github: "https://github.com/mhardiansyah/PPDB_mobile",
    image: ecommerceImg,
  },
  {
    title: "Spotify Clone",
    description: "Clone aplikasi Spotify dengan Flutter sebagai project sekolah. Fitur streaming musik dan UI yang modern.",
    tech: ["Flutter", "Dart", "Firebase"],
    github: "https://github.com/mhardiansyah/spotify-clone",
    image: taskmanagerImg,
  },
  {
    title: "Clinic Mobile",
    description: "Aplikasi mobile untuk manajemen klinik, termasuk pendaftaran pasien dan rekam medis digital.",
    tech: ["Flutter", "Dart","Getx", "API"],
    github: "https://github.com/elviskudo/clinic-mobile",
    image: aichatImg,
  },
  {
    title: "Saku wali mobile",
    description: " Aplikasi mobile untuk memantau keuangan anak, termasuk pembayaran sekolah",
    tech: ["Flutter", "Dart", "API", "Fullstack"],
    github: "https://github.com/mhardiansyah/PPDB_website-Fullstack-",
    image: cmsImg,
  },
  {
    title: "Saku santri mobile",
    description: "Aplikasi mobile untuk memantau keuangan santri, termasuk pembayaran dan laporan keuangan digital.",
    tech: ["Flutter", "Dart", "Getx",  "REST API"],
    github: "https://github.com/mhardiansyah/tugaspakishan-backend-",
    image: weatherImg,
  },
  {
    title: "khalify",
    description: "custom notion  widget dengan dasboard  instagram app stlye untuk memantau aktivitas sosial media dan membangun personal branding di media sosial",
    tech: ["NextJS", "TypeScript", "TailwindCSS",  "api", ],
    github: "https://github.com/mhardiansyah/Portofolio-MH",
    image: socialapiImg,
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="font-display text-3xl font-bold">
          <span className="text-gradient">Projects</span>
        </h2>
        <p className="mt-2 text-muted-foreground">Some of my featured work.</p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="hover-lift group flex flex-col rounded-lg border border-border bg-card overflow-hidden"
            >
              <div className="relative h-40 w-full overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  width={800}
                  height={512}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
              </div>
              <div className="flex flex-1 flex-col p-5">
              <h3 className="font-display text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                {project.title}
              </h3>

              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                {project.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-md bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-4 flex gap-3 border-t border-border pt-3">
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors">
                  <Github className="h-3.5 w-3.5" /> Source Code
                </a>
              </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default ProjectsSection;
