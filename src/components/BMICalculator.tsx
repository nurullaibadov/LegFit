import { useState } from "react";
import { motion } from "framer-motion";
import { Calculator, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";

const BMICalculator = () => {
  const { t } = useLanguage();
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState<number | null>(null);

  const calculateBMI = () => {
    const h = parseFloat(height) / 100;
    const w = parseFloat(weight);
    if (h > 0 && w > 0) {
      setBmi(parseFloat((w / (h * h)).toFixed(1)));
    }
  };

  const getCategory = (bmi: number) => {
    if (bmi < 18.5) return { label: t.bmi?.underweight || "Underweight", color: "text-blue-400" };
    if (bmi < 25) return { label: t.bmi?.normal || "Normal", color: "text-primary" };
    if (bmi < 30) return { label: t.bmi?.overweight || "Overweight", color: "text-warning" };
    return { label: t.bmi?.obese || "Obese", color: "text-destructive" };
  };

  return (
    <section className="py-24 bg-card/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-primary font-bold tracking-[0.3em] text-sm mb-2">{t.bmi?.title || "BMI CALCULATOR"}</p>
          <h2 className="text-3xl md:text-5xl font-black">{t.bmi?.subtitle || "Know Your Body"}</h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card p-8 max-w-lg mx-auto"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <Calculator className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="font-bold">{t.bmi?.calculate || "Calculate Your BMI"}</h3>
              <p className="text-xs text-muted-foreground">{t.bmi?.desc || "Body Mass Index"}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block text-sm font-semibold mb-2">{t.bmi?.heightLabel || "Height (cm)"}</label>
              <input
                type="number"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                placeholder="175"
                className="w-full px-4 py-3 bg-secondary rounded-xl border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">{t.bmi?.weightLabel || "Weight (kg)"}</label>
              <input
                type="number"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder="70"
                className="w-full px-4 py-3 bg-secondary rounded-xl border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
              />
            </div>
          </div>

          <Button onClick={calculateBMI} className="w-full h-12 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 font-bold neon-glow">
            {t.bmi?.calculateBtn || "Calculate"} <ArrowRight className="ml-2 h-4 w-4" />
          </Button>

          {bmi !== null && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 text-center p-6 bg-secondary rounded-xl"
            >
              <p className="text-sm text-muted-foreground mb-1">{t.bmi?.yourBmi || "Your BMI"}</p>
              <p className="text-5xl font-black mb-2">{bmi}</p>
              <p className={`font-bold ${getCategory(bmi).color}`}>{getCategory(bmi).label}</p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default BMICalculator;
