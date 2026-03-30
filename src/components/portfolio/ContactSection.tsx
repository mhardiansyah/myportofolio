import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Send } from "lucide-react";

const socials = [
  { icon: Github, label: "GitHub", href: "https://github.com/mhardiansyah", username: "@mhardiansyah" },
  { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com/in/mhardiansyah", username: "Muhammad Hardiansyah" },
  { icon: Mail, label: "Email", href: "mailto:mhardiansyah@gmail.com", username: "mhardiansyah@gmail.com" },
];

const ContactSection = () => {
  return (
    <section id="contact" className="py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="font-display text-3xl font-bold">
          <span className="text-gradient">Get in Touch</span>
        </h2>
        <p className="mt-2 text-muted-foreground">Let's build something amazing together.</p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {socials.map(({ icon: Icon, label, href, username }, i) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="hover-lift flex items-center gap-4 rounded-lg border border-border bg-card p-5 transition-colors group"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <p className="font-medium text-foreground">{label}</p>
                <p className="text-sm text-muted-foreground">{username}</p>
              </div>
              <Send className="ml-auto h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.a>
          ))}
        </div>

        <div className="mt-16 border-t border-border pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            Designed & Built with 🧡 by Muhammad Hardiansyah
          </p>
        </div>
      </motion.div>
    </section>
  );
};

export default ContactSection;
