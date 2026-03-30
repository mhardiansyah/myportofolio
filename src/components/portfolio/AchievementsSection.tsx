import { motion } from "framer-motion";
import { Award, Trophy, Medal, Zap, ExternalLink } from "lucide-react";
import hackathonImg from "@/assets/achievements/AI.png";
import awsImg from "@/assets/achievements/flutter dasar.png";
import opensourceImg from "@/assets/achievements/opensource.jpg";
import daysImg from "@/assets/achievements/100days.jpg";

const achievements = [
  {
    icon: Award,
    title: "Dicoding sertifikat",
    description: "Belajar dasar AI",
    date: "2025",
    category: "Course",
    color: "text-yellow-400",
    glow: "shadow-yellow-500/20",
    border: "border-yellow-500/30",
    badgeBg: "bg-yellow-500/20",
    categoryBg: "bg-yellow-500/15 text-yellow-500 border-yellow-500/30",
    image: hackathonImg,
  },
  {
    icon: Award,
    title: "Dicoding sertifikat",
    description: "Belajar dasar  pengembangan aplikasi dengan flutter",
    date: "2025",
    category: "Course",
    color: "text-primary",
    glow: "shadow-primary/20",
    border: "border-primary/30",
    badgeBg: "bg-primary/20",
    categoryBg: "bg-primary/15 text-primary border-primary/30",
    image: awsImg,
  },
  // {
  //   icon: Medal,
  //   title: "Open Source Contributor",
  //   description: "Top contributor on major open-source projects",
  //   date: "2024",
  //   category: "Community",
  //   color: "text-emerald-400",
  //   glow: "shadow-emerald-500/20",
  //   border: "border-emerald-500/30",
  //   badgeBg: "bg-emerald-500/20",
  //   categoryBg: "bg-emerald-500/15 text-emerald-500 border-emerald-500/30",
  //   image: opensourceImg,
  // },
  // {
  //   icon: Zap,
  //   title: "100 Days of Code",
  //   description: "Completed 100 consecutive days of coding challenge",
  //   date: "2023",
  //   category: "Challenge",
  //   color: "text-orange-400",
  //   glow: "shadow-orange-500/20",
  //   border: "border-orange-500/30",
  //   badgeBg: "bg-orange-500/20",
  //   categoryBg: "bg-orange-500/15 text-orange-500 border-orange-500/30",
  //   image: daysImg,
  // },
];

const AchievementsSection = () => {
  return (
    <section id="achievements" className="py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="font-display text-3xl font-bold">
          <span className="text-gradient">Achievements</span>
        </h2>
        <p className="mt-2 text-muted-foreground">Milestones & recognitions.</p>

        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {achievements.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className={`group relative overflow-hidden rounded-xl border ${item.border} bg-card/80 backdrop-blur-sm transition-all duration-500 hover:shadow-xl hover:${item.glow} hover:-translate-y-1`}
            >
              {/* Certificate Image with overlay */}
              <div className="relative h-44 overflow-hidden">
                <img
                  src={item.image}
                  alt={`${item.title} certificate`}
                  loading="lazy"
                  width={800}
                  height={512}
                  className="h-full w-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-110"
                />
                {/* Gradient overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-card/30" />

                {/* Floating icon badge */}
                <motion.div
                  whileHover={{ rotate: 12, scale: 1.1 }}
                  className={`absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-xl ${item.badgeBg} border ${item.border} backdrop-blur-md shadow-lg`}
                >
                  <item.icon className={`h-5 w-5 ${item.color}`} />
                </motion.div>

                {/* Year pill */}
                <div className="absolute left-3 top-3 rounded-full bg-background/70 px-3 py-1 text-[11px] font-semibold tracking-wider text-foreground backdrop-blur-md border border-border/50">
                  {item.date}
                </div>
              </div>

              {/* Content */}
              <div className="relative p-5">
                {/* Decorative line */}
                <div className={`absolute left-5 top-0 h-[2px] w-10 rounded-full ${item.badgeBg}`} />

                <div className="mb-2">
                  <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest ${item.categoryBg}`}>
                    {item.category}
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>

                {/* View detail hint */}
                <div className="mt-3 flex items-center gap-1.5 text-xs font-medium text-muted-foreground/60 group-hover:text-primary/70 transition-colors duration-300">
                  <ExternalLink className="h-3 w-3" />
                  <span>View certificate</span>
                </div>
              </div>

              {/* Hover glow effect */}
              <div className={`absolute -inset-px rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none border ${item.border}`} />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default AchievementsSection;
