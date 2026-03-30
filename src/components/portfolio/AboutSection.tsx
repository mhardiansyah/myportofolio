import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Heart } from "lucide-react";

const AboutSection = () => {
  return (
    <section id="about" className="py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="font-display text-3xl font-bold">
          <span className="text-gradient">About Me</span>
        </h2>
        <p className="mt-2 text-muted-foreground">A little about who I am.</p>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {[
            {
              icon: Briefcase,
              title: "Experience",
              desc: "Building mobile apps with Flutter/Dart and fullstack web applications with TypeScript & modern frameworks.",
            },
            {
              icon: GraduationCap,
              title: "Education",
              desc: "Lulusan SMK jurusan Rekayasa Perangkat Lunak (RPL) dengan fokus pada pengembangan software.",
            },
            {
              icon: Heart,
              title: "Passion",
              desc: "Love crafting beautiful mobile experiences and contributing to real-world projects like clinic management systems.",
            },
          ].map(({ icon: Icon, title, desc }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="hover-lift rounded-lg border border-border bg-card p-6"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-foreground">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default AboutSection;
