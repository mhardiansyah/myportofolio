import { Home, User, Code2, FolderGit2, Trophy, Github, Mail, Menu, X } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ThemeToggle from "./ThemeToggle";
import avatarImg from "@/assets/avatar.png";

const navItems = [
  { icon: Home, label: "Home", href: "#home" },
  { icon: User, label: "About", href: "#about" },
  { icon: Code2, label: "Tech Stack", href: "#skills" },
  { icon: Github, label: "GitHub", href: "#github" },
  { icon: FolderGit2, label: "Projects", href: "#projects" },
  { icon: Trophy, label: "Achievements", href: "#achievements" },
  { icon: Mail, label: "Contact", href: "#contact" },
];

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState("#home");

  const handleClick = (href: string) => {
    setActive(href);
    setIsOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 left-4 z-50 flex h-10 w-10 items-center justify-center rounded-lg bg-card text-foreground lg:hidden glow-border"
      >
        {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {/* Mobile overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-30 bg-background/80 backdrop-blur-sm lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        initial={false}
        className={`fixed top-0 left-0 z-40 flex h-full w-64 flex-col border-r border-border bg-card/80 backdrop-blur-xl transition-transform lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Profile section */}
        <div className="flex flex-col items-center gap-3 border-b border-border p-6 pt-8">
          <div className="relative">
            <div className="h-20 w-20 overflow-hidden rounded-full border-2 border-primary glow-border">
              <img src={avatarImg} alt="Muhammad Hardiansyah" className="h-full w-full object-cover" />
            </div>
            <span className="absolute bottom-0 right-0 h-4 w-4 rounded-full border-2 border-card" style={{ backgroundColor: "hsl(142, 71%, 45%)" }} />
          </div>
          <div className="text-center">
            <h3 className="font-display text-lg font-semibold text-foreground">Muhammad Hardiansyah</h3>
            <p className="text-sm text-muted-foreground">Mobile Developer</p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-500">
            <span className="h-1.5 w-1.5 animate-pulse-glow rounded-full bg-emerald-500" />
            Open to Work
          </span>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto p-4">
          <ul className="space-y-1">
            {navItems.map(({ icon: Icon, label, href }) => (
              <li key={href}>
                <button
                  onClick={() => handleClick(href)}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all ${
                    active === href
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:bg-surface-hover hover:text-foreground"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {label}
                  {active === href && (
                    <motion.div
                      layoutId="activeNav"
                      className="ml-auto h-1.5 w-1.5 rounded-full bg-primary"
                    />
                  )}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-border p-4">
          <ThemeToggle />
          <p className="text-xs text-muted-foreground">© 2026</p>
        </div>
      </motion.aside>
    </>
  );
};

export default Sidebar;
