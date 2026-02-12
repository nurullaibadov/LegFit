import { useState } from "react";
import { motion } from "framer-motion";
import { CalendarDays, Clock, User, CheckCircle } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import Footer from "@/components/Footer";
import { toast } from "sonner";

const timeSlots = ["06:00", "07:00", "08:00", "09:00", "10:00", "11:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00"];

const Booking = () => {
  const { t } = useLanguage();
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [selectedTrainer, setSelectedTrainer] = useState("");
  const [bookings, setBookings] = useState([
    { id: 1, date: "2026-02-14", time: "10:00", type: "Personal Training", trainer: "Alex Johnson" },
    { id: 2, date: "2026-02-16", time: "18:00", type: "Yoga", trainer: "Sarah Lee" },
  ]);

  const handleBook = () => {
    if (!selectedDate || !selectedTime || !selectedType || !selectedTrainer) {
      toast.error("Please fill in all fields");
      return;
    }
    setBookings((prev) => [
      ...prev,
      { id: Date.now(), date: selectedDate, time: selectedTime, type: selectedType, trainer: selectedTrainer },
    ]);
    toast.success("Booking confirmed!");
    setSelectedDate("");
    setSelectedTime("");
    setSelectedType("");
    setSelectedTrainer("");
  };

  return (
    <div className="min-h-screen pt-24">
      <div className="container mx-auto px-4 pb-24">
        <div className="text-center mb-12">
          <p className="text-primary font-bold tracking-[0.3em] text-sm mb-2">{t.booking.title}</p>
          <h2 className="text-3xl md:text-5xl font-black">{t.booking.subtitle}</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Booking Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-card p-8 space-y-6"
          >
            <div>
              <label className="block text-sm font-semibold mb-2">{t.booking.date}</label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full px-4 py-3 bg-secondary rounded-xl border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">{t.booking.time}</label>
              <div className="grid grid-cols-4 gap-2">
                {timeSlots.map((time) => (
                  <button
                    key={time}
                    onClick={() => setSelectedTime(time)}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      selectedTime === time
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-muted-foreground hover:bg-muted"
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">{t.booking.type}</label>
              <div className="grid grid-cols-2 gap-2">
                {t.booking.types.map((type) => (
                  <button
                    key={type}
                    onClick={() => setSelectedType(type)}
                    className={`px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                      selectedType === type
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-muted-foreground hover:bg-muted"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">{t.booking.trainer}</label>
              <div className="grid grid-cols-2 gap-2">
                {t.booking.trainers.map((trainer) => (
                  <button
                    key={trainer}
                    onClick={() => setSelectedTrainer(trainer)}
                    className={`px-4 py-3 rounded-xl text-sm font-medium transition-colors flex items-center gap-2 ${
                      selectedTrainer === trainer
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-muted-foreground hover:bg-muted"
                    }`}
                  >
                    <User className="h-4 w-4" /> {trainer}
                  </button>
                ))}
              </div>
            </div>

            <Button onClick={handleBook} className="w-full h-14 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 font-bold text-base neon-glow">
              {t.booking.book}
            </Button>
          </motion.div>

          {/* Upcoming Bookings */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <h3 className="text-xl font-bold mb-4">{t.booking.upcoming}</h3>
            {bookings.map((booking) => (
              <div key={booking.id} className="glass-card p-6 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <CheckCircle className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold">{booking.type}</p>
                  <p className="text-sm text-muted-foreground">{booking.trainer}</p>
                </div>
                <div className="text-right text-sm">
                  <p className="flex items-center gap-1 text-muted-foreground"><CalendarDays className="h-3 w-3" /> {booking.date}</p>
                  <p className="flex items-center gap-1 text-muted-foreground"><Clock className="h-3 w-3" /> {booking.time}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Booking;
