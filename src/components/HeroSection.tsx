import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import heroImg from "@/assets/hero-gym.jpg";

const HeroSection = () => {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img src={heroImg} alt="Modern gym interior" className="w-full h-full object-cover" />
        <div className="hero-overlay absolute inset-0" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 pt-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="text-primary font-bold tracking-[0.3em] text-sm mb-4"
          >
            {t.hero.subtitle}
          </motion.p>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-[0.9] mb-6 text-[hsl(0,0%,95%)]">
            {t.hero.title.split(" ").map((word, i) => (
              <span key={i} className={i === t.hero.title.split(" ").length - 1 ? "gradient-text" : ""}>
                {word}{" "}
              </span>
            ))}
          </h1>

          <p className="text-lg md:text-xl text-[hsl(0,0%,70%)] max-w-lg mb-8">
            {t.hero.description}
          </p>

          <div className="flex flex-wrap gap-4">
            <Link to="/booking">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 neon-glow text-base font-bold px-8 h-14 rounded-xl">
                {t.hero.cta} <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/pricing">
              <Button size="lg" variant="outline" className="border-[hsl(0,0%,30%)] text-[hsl(0,0%,90%)] hover:bg-[hsl(0,0%,15%)] text-base font-bold px-8 h-14 rounded-xl">
                <Play className="mr-2 h-5 w-5" /> {t.hero.secondary}
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex gap-8 mt-16"
          >
            {[
              { value: "5K+", label: "Members" },
              { value: "50+", label: "Classes" },
              { value: "98%", label: "Satisfaction" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-3xl font-black text-primary">{stat.value}</p>
                <p className="text-sm text-[hsl(0,0%,50%)]">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
