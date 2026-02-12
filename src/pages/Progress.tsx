import { motion } from "framer-motion";
import { Flame, Dumbbell, Scale, TrendingUp, Trophy, Target, Zap, Award } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";
import Footer from "@/components/Footer";

const weightData = [
  { week: "W1", weight: 85 },
  { week: "W2", weight: 84.2 },
  { week: "W3", weight: 83.5 },
  { week: "W4", weight: 83.8 },
  { week: "W5", weight: 82.6 },
  { week: "W6", weight: 81.9 },
  { week: "W7", weight: 81.2 },
  { week: "W8", weight: 80.5 },
];

const workoutData = [
  { day: "Mon", mins: 60 },
  { day: "Tue", mins: 45 },
  { day: "Wed", mins: 0 },
  { day: "Thu", mins: 75 },
  { day: "Fri", mins: 55 },
  { day: "Sat", mins: 90 },
  { day: "Sun", mins: 30 },
];

const achievements = [
  { icon: Trophy, title: "First Month", desc: "Completed 30 days" },
  { icon: Flame, title: "Calorie Crusher", desc: "Burned 10,000 kcal" },
  { icon: Zap, title: "Speed Demon", desc: "5 workouts in a row" },
  { icon: Award, title: "PR Breaker", desc: "New personal record" },
];

const Progress = () => {
  const { t } = useLanguage();

  const stats = [
    { icon: Scale, label: t.progress.weight, value: "80.5", change: "-4.5 kg" },
    { icon: Dumbbell, label: t.progress.workouts, value: "47", change: "+12 this month" },
    { icon: Flame, label: t.progress.calories, value: "32,450", change: "+5,200 this week" },
    { icon: TrendingUp, label: t.progress.streak, value: "14", change: "Best: 21 days" },
  ];

  return (
    <div className="min-h-screen pt-24">
      <div className="container mx-auto px-4 pb-24">
        <div className="text-center mb-12">
          <p className="text-primary font-bold tracking-[0.3em] text-sm mb-2">{t.progress.title}</p>
          <h2 className="text-3xl md:text-5xl font-black">{t.progress.subtitle}</h2>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8 max-w-5xl mx-auto">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-6"
            >
              <stat.icon className="h-6 w-6 text-primary mb-3" />
              <p className="text-2xl font-black">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
              <p className="text-xs text-primary mt-1">{stat.change}</p>
            </motion.div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-5xl mx-auto mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-card p-6"
          >
            <h3 className="font-bold mb-4">{t.progress.bodyMetrics}</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={weightData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220 15% 20%)" />
                <XAxis dataKey="week" stroke="hsl(220 10% 50%)" fontSize={12} />
                <YAxis stroke="hsl(220 10% 50%)" fontSize={12} domain={[78, 86]} />
                <Tooltip
                  contentStyle={{ background: "hsl(220 18% 10%)", border: "1px solid hsl(220 15% 18%)", borderRadius: "12px" }}
                  labelStyle={{ color: "hsl(0 0% 95%)" }}
                />
                <Line type="monotone" dataKey="weight" stroke="hsl(84 81% 44%)" strokeWidth={3} dot={{ fill: "hsl(84 81% 44%)", r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="glass-card p-6"
          >
            <h3 className="font-bold mb-4">{t.progress.thisWeek}</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={workoutData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220 15% 20%)" />
                <XAxis dataKey="day" stroke="hsl(220 10% 50%)" fontSize={12} />
                <YAxis stroke="hsl(220 10% 50%)" fontSize={12} />
                <Tooltip
                  contentStyle={{ background: "hsl(220 18% 10%)", border: "1px solid hsl(220 15% 18%)", borderRadius: "12px" }}
                  labelStyle={{ color: "hsl(0 0% 95%)" }}
                />
                <Bar dataKey="mins" fill="hsl(84 81% 44%)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Achievements */}
        <div className="max-w-5xl mx-auto">
          <h3 className="font-bold mb-4 text-xl">{t.progress.achievements}</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {achievements.map((a, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="glass-card p-6 text-center"
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                  <a.icon className="h-6 w-6 text-primary" />
                </div>
                <p className="font-bold text-sm">{a.title}</p>
                <p className="text-xs text-muted-foreground">{a.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Progress;
