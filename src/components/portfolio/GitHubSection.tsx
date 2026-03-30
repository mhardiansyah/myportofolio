import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { GitCommit, Star, GitFork, Users } from "lucide-react";
import { GitHubCalendar } from 'react-github-calendar';

const GitHubSection = () => {
  const [githubData, setGithubData] = useState({
    repos: "0",
    followers: "0",
    following: "0",
  });

  // Ambil data statistik user (Repos, Followers, Following)
  useEffect(() => {
    fetch("https://api.github.com/users/mhardiansyah")
      .then((res) => res.json())
      .then((data) => {
        setGithubData({
          repos: data.public_repos?.toString() || "0",
          followers: data.followers?.toString() || "0",
          following: data.following?.toString() || "0",
        });
      })
      .catch((err) => console.error("Error fetching GitHub stats:", err));
  }, []);

  const stats = [
    // Label Contributions akan otomatis ter-update di dalam widget calendar
    { icon: Star, label: "Public Repos", value: githubData.repos },
    { icon: GitFork, label: "Followers", value: githubData.followers },
    { icon: Users, label: "Following", value: githubData.following },
  ];

  // Tema warna agar sesuai dengan UI Dark Mode Anda
  const calendarTheme = {
    dark: ["#161b22", "#0e4429", "#006d32", "#26a641", "#39d353"],
  };

  return (
    <section id="github" className="py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="font-display text-3xl font-bold">
          <span className="text-gradient">GitHub Activity</span>
        </h2>
        <p className="mt-2 text-muted-foreground">
          My coding activity over the past year.{" "}
          <a
            href="https://github.com/mhardiansyah"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            @mhardiansyah
          </a>
        </p>

        {/* Stats Grid */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {stats.map(({ icon: Icon, label, value }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="hover-lift rounded-lg border border-border bg-card p-4"
            >
              <Icon className="h-5 w-5 text-primary" />
              <p className="mt-3 font-display text-2xl font-bold text-foreground">
                {value}
              </p>
              <p className="text-sm text-muted-foreground">{label}</p>
            </motion.div>
          ))}
        </div>

        {/* Real GitHub Contribution Graph */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-8 rounded-lg border border-border bg-card p-6"
        >
          <p className="mb-6 text-sm font-medium text-muted-foreground">
            Contribution Graph
          </p>
          
          <div className="flex justify-center overflow-hidden">
            <GitHubCalendar
              username="mhardiansyah"
              theme={calendarTheme}
              fontSize={12}
              blockSize={12}
              blockMargin={4}
              colorScheme="dark"
              showWeekdayLabels
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default GitHubSection;