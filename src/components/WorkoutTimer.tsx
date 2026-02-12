import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Play, Pause, RotateCcw, Timer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";

const WorkoutTimer = () => {
  const { t } = useLanguage();
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [mode, setMode] = useState<"stopwatch" | "countdown">("stopwatch");
  const [countdownStart, setCountdownStart] = useState(60);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setSeconds((prev) => {
          if (mode === "countdown" && prev <= 1) {
            setIsRunning(false);
            return 0;
          }
          return mode === "stopwatch" ? prev + 1 : prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning, mode]);

  const reset = () => {
    setIsRunning(false);
    setSeconds(mode === "countdown" ? countdownStart : 0);
  };

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
  };

  const presets = [30, 60, 90, 120, 180, 300];

  return (
    <section className="py-24 bg-card/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="text-primary font-bold tracking-[0.3em] text-sm mb-2">{t.timer?.title || "WORKOUT TIMER"}</p>
          <h2 className="text-3xl md:text-5xl font-black">{t.timer?.subtitle || "Stay On Track"}</h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card p-8 max-w-md mx-auto text-center"
        >
          {/* Mode Toggle */}
          <div className="inline-flex items-center bg-secondary rounded-xl p-1 mb-8">
            <button
              onClick={() => { setMode("stopwatch"); setSeconds(0); setIsRunning(false); }}
              className={`px-5 py-2 rounded-lg text-sm font-semibold transition-colors ${mode === "stopwatch" ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}
            >
              {t.timer?.stopwatch || "Stopwatch"}
            </button>
            <button
              onClick={() => { setMode("countdown"); setSeconds(countdownStart); setIsRunning(false); }}
              className={`px-5 py-2 rounded-lg text-sm font-semibold transition-colors ${mode === "countdown" ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}
            >
              {t.timer?.countdown || "Countdown"}
            </button>
          </div>

          {/* Timer Display */}
          <div className="relative mb-8">
            <div className="w-48 h-48 rounded-full border-4 border-primary/20 mx-auto flex items-center justify-center relative">
              <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 200 200">
                <circle
                  cx="100" cy="100" r="96"
                  fill="none"
                  stroke="hsl(84 81% 44%)"
                  strokeWidth="4"
                  strokeDasharray={`${(mode === "countdown" ? (1 - seconds / countdownStart) : (seconds % 60) / 60) * 603} 603`}
                  strokeLinecap="round"
                  className="transition-all duration-1000"
                />
              </svg>
              <p className="text-5xl font-black font-mono">{formatTime(seconds)}</p>
            </div>
          </div>

          {/* Presets for countdown */}
          {mode === "countdown" && !isRunning && (
            <div className="flex flex-wrap gap-2 justify-center mb-6">
              {presets.map((p) => (
                <button
                  key={p}
                  onClick={() => { setCountdownStart(p); setSeconds(p); }}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    countdownStart === p ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground hover:bg-muted"
                  }`}
                >
                  {formatTime(p)}
                </button>
              ))}
            </div>
          )}

          {/* Controls */}
          <div className="flex gap-3 justify-center">
            <Button
              onClick={() => setIsRunning(!isRunning)}
              className="h-14 w-14 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 neon-glow p-0"
            >
              {isRunning ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6 ml-0.5" />}
            </Button>
            <Button
              onClick={reset}
              variant="outline"
              className="h-14 w-14 rounded-full p-0 border-border"
            >
              <RotateCcw className="h-5 w-5" />
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WorkoutTimer;
