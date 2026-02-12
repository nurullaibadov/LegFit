import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const testimonials = [
  { name: "Sarah K.", role: "Lost 20kg", rating: 5, text: "LegFit completely changed my life. The trainers are incredible and the community keeps me motivated every single day.", avatar: "SK" },
  { name: "Mike R.", role: "Pro Member", rating: 5, text: "Best gym I've ever been to. The equipment is top-notch and the smart training plans are a game changer.", avatar: "MR" },
  { name: "Emma L.", role: "Fitness Competitor", rating: 5, text: "From beginner to competition stage in 18 months. The coaches here truly care about your goals.", avatar: "EL" },
  { name: "David C.", role: "Elite Member", rating: 5, text: "The recovery zone alone is worth the membership. Cryotherapy and sauna after every workout is amazing.", avatar: "DC" },
];

const TestimonialsSection = () => {
  const { t } = useLanguage();

  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary rounded-full blur-3xl" />
      </div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <p className="text-primary font-bold tracking-[0.3em] text-sm mb-2">{t.testimonials?.title || "TESTIMONIALS"}</p>
          <h2 className="text-3xl md:text-5xl font-black">{t.testimonials?.subtitle || "What Our Members Say"}</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {testimonials.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-6 relative group hover:border-primary/50 transition-all"
            >
              <Quote className="h-8 w-8 text-primary/20 absolute top-4 right-4" />
              <div className="flex gap-1 mb-4">
                {Array.from({ length: item.rating }).map((_, si) => (
                  <Star key={si} className="h-4 w-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-sm text-muted-foreground mb-6 leading-relaxed">"{item.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">
                  {item.avatar}
                </div>
                <div>
                  <p className="font-semibold text-sm">{item.name}</p>
                  <p className="text-xs text-muted-foreground">{item.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
