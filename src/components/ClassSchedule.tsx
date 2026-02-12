import { motion } from "framer-motion";
import { Clock, Users, Flame } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const schedule = [
  { time: "06:00", name: "Morning HIIT", trainer: "Alex J.", duration: "45 min", intensity: "High", spots: 8 },
  { time: "08:00", name: "Yoga Flow", trainer: "Sarah L.", duration: "60 min", intensity: "Low", spots: 15 },
  { time: "10:00", name: "Strength Training", trainer: "David K.", duration: "60 min", intensity: "High", spots: 12 },
  { time: "12:00", name: "Boxing Cardio", trainer: "Maria G.", duration: "45 min", intensity: "High", spots: 10 },
  { time: "15:00", name: "Pilates Core", trainer: "Sarah L.", duration: "50 min", intensity: "Medium", spots: 14 },
  { time: "17:00", name: "CrossFit WOD", trainer: "Alex J.", duration: "60 min", intensity: "Extreme", spots: 6 },
  { time: "19:00", name: "Spin Class", trainer: "Maria G.", duration: "45 min", intensity: "High", spots: 20 },
  { time: "20:30", name: "Meditation & Stretch", trainer: "David K.", duration: "30 min", intensity: "Low", spots: 25 },
];

const intensityColor: Record<string, string> = {
  Low: "bg-blue-500/10 text-blue-400",
  Medium: "bg-warning/10 text-warning",
  High: "bg-orange-500/10 text-orange-400",
  Extreme: "bg-destructive/10 text-destructive",
};

const ClassSchedule = () => {
  const { t } = useLanguage();

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-primary font-bold tracking-[0.3em] text-sm mb-2">{t.schedule?.title || "CLASS SCHEDULE"}</p>
          <h2 className="text-3xl md:text-5xl font-black">{t.schedule?.subtitle || "Today's Classes"}</h2>
        </div>

        <div className="max-w-4xl mx-auto space-y-3">
          {schedule.map((cls, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="glass-card p-5 flex items-center gap-4 hover:border-primary/50 transition-all group"
            >
              <div className="text-center min-w-[60px]">
                <p className="text-lg font-black text-primary">{cls.time}</p>
              </div>
              <div className="h-10 w-px bg-border" />
              <div className="flex-1 min-w-0">
                <p className="font-bold truncate">{cls.name}</p>
                <p className="text-xs text-muted-foreground">{cls.trainer} • {cls.duration}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-bold ${intensityColor[cls.intensity] || ""}`}>
                <Flame className="h-3 w-3 inline mr-1" />{cls.intensity}
              </span>
              <div className="flex items-center gap-1 text-xs text-muted-foreground min-w-[60px] justify-end">
                <Users className="h-3 w-3" /> {cls.spots} spots
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClassSchedule;
