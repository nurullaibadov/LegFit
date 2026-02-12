import { motion } from "framer-motion";
import { Clock, BarChart3, Calendar } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const TrainingPlansSection = () => {
  const { t } = useLanguage();

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-primary font-bold tracking-[0.3em] text-sm mb-2">{t.training.title}</p>
          <h2 className="text-3xl md:text-5xl font-black">{t.training.subtitle}</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {t.training.plans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-8 hover:border-primary/50 transition-all group"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold">{plan.name}</h3>
                <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold">{plan.level}</span>
              </div>
              <p className="text-muted-foreground mb-6">{plan.desc}</p>
              <div className="flex gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1"><Clock className="h-4 w-4 text-primary" /> {plan.duration}</span>
                <span className="flex items-center gap-1"><Calendar className="h-4 w-4 text-primary" /> {plan.days}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrainingPlansSection;
