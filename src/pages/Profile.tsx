import { useState } from "react";
import { motion } from "framer-motion";
import { User, Mail, Phone, Crown, Calendar, Target, TrendingUp, Camera } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import Footer from "@/components/Footer";
import { toast } from "sonner";

const Profile = () => {
  const { t } = useLanguage();
  const [profile, setProfile] = useState({
    name: "John Doe",
    email: "john@example.com",
    phone: "+1 555 123 4567",
    membership: "Pro",
    joined: "2025-06-15",
  });

  const [goals, setGoals] = useState([
    { id: 1, text: "Lose 10 kg", progress: 65 },
    { id: 2, text: "Bench Press 100 kg", progress: 40 },
    { id: 3, text: "Run 5K under 25 min", progress: 80 },
  ]);

  const handleSave = () => toast.success("Profile saved!");

  return (
    <div className="min-h-screen pt-24">
      <div className="container mx-auto px-4 pb-24">
        <div className="text-center mb-12">
          <p className="text-primary font-bold tracking-[0.3em] text-sm mb-2">{t.profile.title}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {/* Profile Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-8 text-center"
          >
            <div className="relative w-28 h-28 mx-auto mb-6">
              <div className="w-28 h-28 rounded-full bg-primary/20 flex items-center justify-center">
                <User className="h-14 w-14 text-primary" />
              </div>
              <button className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                <Camera className="h-4 w-4 text-primary-foreground" />
              </button>
            </div>
            <h3 className="text-xl font-bold">{profile.name}</h3>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold mt-2">
              <Crown className="h-3 w-3" /> {profile.membership}
            </span>
            <p className="text-sm text-muted-foreground mt-3 flex items-center justify-center gap-1">
              <Calendar className="h-3 w-3" /> {t.profile.joined}: {profile.joined}
            </p>
          </motion.div>

          {/* Edit Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-card p-8 lg:col-span-2 space-y-5"
          >
            {[
              { label: t.profile.name, icon: User, key: "name" as const },
              { label: t.profile.email, icon: Mail, key: "email" as const },
              { label: t.profile.phone, icon: Phone, key: "phone" as const },
            ].map((field) => (
              <div key={field.key}>
                <label className="block text-sm font-semibold mb-2">{field.label}</label>
                <div className="relative">
                  <field.icon className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input
                    type="text"
                    value={profile[field.key]}
                    onChange={(e) => setProfile({ ...profile, [field.key]: e.target.value })}
                    className="w-full pl-11 pr-4 py-3 bg-secondary rounded-xl border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                  />
                </div>
              </div>
            ))}
            <Button onClick={handleSave} className="w-full h-12 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 font-bold">
              {t.profile.save}
            </Button>
          </motion.div>

          {/* Goals */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-card p-8 lg:col-span-3"
          >
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Target className="h-5 w-5 text-primary" /> {t.profile.goals}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {goals.map((goal) => (
                <div key={goal.id} className="bg-secondary rounded-xl p-5">
                  <div className="flex items-center justify-between mb-3">
                    <p className="font-semibold text-sm">{goal.text}</p>
                    <span className="text-primary font-bold text-sm">{goal.progress}%</span>
                  </div>
                  <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${goal.progress}%` }}
                      transition={{ duration: 1, delay: 0.5 }}
                      className="h-full bg-primary rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Profile;
