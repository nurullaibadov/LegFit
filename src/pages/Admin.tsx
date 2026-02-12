import { useState } from "react";
import { motion } from "framer-motion";
import { Users, DollarSign, CalendarCheck, BookOpen, TrendingUp, MoreHorizontal, LogOut } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import Footer from "@/components/Footer";
import AdminLogin from "@/components/AdminLogin";
import { Button } from "@/components/ui/button";

const revenueData = [
  { month: "Jan", revenue: 12000 },
  { month: "Feb", revenue: 15000 },
  { month: "Mar", revenue: 13500 },
  { month: "Apr", revenue: 18000 },
  { month: "May", revenue: 21000 },
  { month: "Jun", revenue: 19500 },
  { month: "Jul", revenue: 24000 },
];

const recentMembers = [
  { name: "Emma Wilson", plan: "Elite", date: "2026-02-10", avatar: "EW" },
  { name: "James Chen", plan: "Pro", date: "2026-02-09", avatar: "JC" },
  { name: "Sofia Martinez", plan: "Starter", date: "2026-02-08", avatar: "SM" },
  { name: "Liam Brown", plan: "Pro", date: "2026-02-07", avatar: "LB" },
  { name: "Ava Taylor", plan: "Elite", date: "2026-02-06", avatar: "AT" },
];

const Admin = () => {
  const { t } = useLanguage();
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return sessionStorage.getItem("admin-auth") === "true";
  });

  const handleLogout = () => {
    sessionStorage.removeItem("admin-auth");
    setIsAuthenticated(false);
  };

  if (!isAuthenticated) {
    return <AdminLogin onLogin={() => setIsAuthenticated(true)} />;
  }

  const stats = [
    { icon: Users, label: t.admin.members, value: "5,247", change: "+12%" },
    { icon: DollarSign, label: t.admin.revenue, value: "$24,000", change: "+18%" },
    { icon: CalendarCheck, label: t.admin.bookings, value: "328", change: "+8%" },
    { icon: BookOpen, label: t.admin.classes, value: "12", change: "Active" },
  ];

  return (
    <div className="min-h-screen pt-24">
      <div className="container mx-auto px-4 pb-24">
        <div className="flex items-center justify-between mb-12">
          <div>
            <p className="text-primary font-bold tracking-[0.3em] text-sm mb-2">{t.admin.title}</p>
          </div>
          <Button
            onClick={handleLogout}
            variant="outline"
            className="border-destructive/50 text-destructive hover:bg-destructive/10"
          >
            <LogOut className="h-4 w-4 mr-2" /> {t.admin.logout}
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8 max-w-6xl mx-auto">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-6"
            >
              <div className="flex items-center justify-between mb-3">
                <stat.icon className="h-5 w-5 text-primary" />
                <span className="text-xs text-primary font-bold flex items-center gap-1">
                  <TrendingUp className="h-3 w-3" /> {stat.change}
                </span>
              </div>
              <p className="text-2xl font-black">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {/* Revenue Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-card p-6 lg:col-span-2"
          >
            <h3 className="font-bold mb-4">{t.admin.overview}</h3>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="revGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(84 81% 44%)" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="hsl(84 81% 44%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220 15% 20%)" />
                <XAxis dataKey="month" stroke="hsl(220 10% 50%)" fontSize={12} />
                <YAxis stroke="hsl(220 10% 50%)" fontSize={12} />
                <Tooltip
                  contentStyle={{ background: "hsl(220 18% 10%)", border: "1px solid hsl(220 15% 18%)", borderRadius: "12px" }}
                  labelStyle={{ color: "hsl(0 0% 95%)" }}
                />
                <Area type="monotone" dataKey="revenue" stroke="hsl(84 81% 44%)" strokeWidth={3} fill="url(#revGradient)" />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Recent Members */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="glass-card p-6"
          >
            <h3 className="font-bold mb-4">{t.admin.recentMembers}</h3>
            <div className="space-y-4">
              {recentMembers.map((member, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">
                    {member.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm truncate">{member.name}</p>
                    <p className="text-xs text-muted-foreground">{member.plan} • {member.date}</p>
                  </div>
                  <button className="p-1 hover:bg-muted rounded">
                    <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
                  </button>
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

export default Admin;
