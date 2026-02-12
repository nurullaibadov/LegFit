import React, { createContext, useContext, useState } from "react";

export type Language = "en" | "tr";

const translations = {
  en: {
    nav: { home: "Home", pricing: "Pricing", training: "Training", booking: "Booking", progress: "Progress", profile: "Profile", admin: "Admin" },
    hero: {
      title: "TRANSFORM YOUR BODY",
      subtitle: "UNLEASH YOUR POTENTIAL",
      description: "Join the most advanced fitness facility with cutting-edge equipment, expert trainers, and a community that pushes boundaries.",
      cta: "Start Your Journey",
      secondary: "View Plans",
    },
    features: {
      title: "WHY CHOOSE US",
      subtitle: "Everything you need to achieve your fitness goals",
      items: [
        { title: "Smart Training", desc: "AI-powered workout plans that adapt to your progress and goals" },
        { title: "Expert Coaches", desc: "Certified trainers with 10+ years of experience at your service" },
        { title: "Nutrition Plans", desc: "Custom meal plans designed by professional nutritionists" },
        { title: "24/7 Access", desc: "Train whenever you want with round-the-clock facility access" },
        { title: "Recovery Zone", desc: "Cryotherapy, sauna, and massage services for optimal recovery" },
        { title: "Community", desc: "Join challenges, compete with friends, and celebrate wins together" },
      ],
    },
    pricing: {
      title: "MEMBERSHIP PLANS",
      subtitle: "Choose the plan that fits your lifestyle",
      monthly: "Monthly",
      yearly: "Yearly",
      popular: "Most Popular",
      cta: "Get Started",
      plans: [
        { name: "Starter", price: 29, yearlyPrice: 290, features: ["Gym Access", "Basic Equipment", "Locker Room", "Free WiFi"] },
        { name: "Pro", price: 59, yearlyPrice: 590, features: ["Everything in Starter", "Group Classes", "Personal Trainer (2x/mo)", "Nutrition Plan", "Sauna Access"] },
        { name: "Elite", price: 99, yearlyPrice: 990, features: ["Everything in Pro", "Unlimited PT Sessions", "Recovery Zone", "Priority Booking", "Guest Passes (2/mo)", "Custom Programs"] },
      ],
    },
    training: {
      title: "TRAINING PLANS",
      subtitle: "Structured programs for every fitness level",
      plans: [
        { name: "Muscle Building", duration: "12 weeks", level: "Intermediate", days: "5 days/week", desc: "Progressive overload program designed to maximize hypertrophy" },
        { name: "Fat Burner", duration: "8 weeks", level: "All Levels", days: "4 days/week", desc: "High-intensity interval training combined with strength work" },
        { name: "Strength Foundation", duration: "16 weeks", level: "Beginner", days: "3 days/week", desc: "Build a solid foundation with compound movements" },
        { name: "Athletic Performance", duration: "10 weeks", level: "Advanced", days: "6 days/week", desc: "Sport-specific training for competitive athletes" },
      ],
    },
    booking: {
      title: "BOOK A SESSION",
      subtitle: "Reserve your spot in classes and personal training",
      date: "Select Date",
      time: "Select Time",
      type: "Session Type",
      trainer: "Select Trainer",
      book: "Book Now",
      upcoming: "Upcoming Bookings",
      types: ["Personal Training", "Group Class", "Yoga", "Boxing", "CrossFit", "Swimming"],
      trainers: ["Alex Johnson", "Maria Garcia", "David Kim", "Sarah Lee"],
    },
    progress: {
      title: "YOUR PROGRESS",
      subtitle: "Track your fitness journey",
      weight: "Weight (kg)",
      workouts: "Workouts",
      calories: "Calories Burned",
      streak: "Day Streak",
      thisWeek: "This Week",
      bodyMetrics: "Body Metrics",
      achievements: "Achievements",
    },
    profile: {
      title: "MY PROFILE",
      name: "Full Name",
      email: "Email",
      phone: "Phone",
      membership: "Membership",
      joined: "Member Since",
      save: "Save Changes",
      stats: "My Stats",
      goals: "My Goals",
    },
    admin: {
      title: "ADMIN DASHBOARD",
      members: "Total Members",
      revenue: "Monthly Revenue",
      bookings: "Active Bookings",
      classes: "Classes Today",
      recentMembers: "Recent Members",
      overview: "Revenue Overview",
      loginTitle: "Admin Access",
      loginSubtitle: "Enter your credentials to continue",
      loginSuccess: "Welcome, Admin!",
      loginError: "Invalid credentials",
      username: "Username",
      password: "Password",
      loginBtn: "Sign In",
      logout: "Logout",
    },
    footer: {
      tagline: "Transform your body, transform your life.",
      quickLinks: "Quick Links",
      contact: "Contact",
      followUs: "Follow Us",
      rights: "All rights reserved.",
    },
    testimonials: {
      title: "TESTIMONIALS",
      subtitle: "What Our Members Say",
    },
    bmi: {
      title: "BMI CALCULATOR",
      subtitle: "Know Your Body",
      calculate: "Calculate Your BMI",
      desc: "Body Mass Index",
      heightLabel: "Height (cm)",
      weightLabel: "Weight (kg)",
      calculateBtn: "Calculate",
      yourBmi: "Your BMI",
      underweight: "Underweight",
      normal: "Normal",
      overweight: "Overweight",
      obese: "Obese",
    },
    schedule: {
      title: "CLASS SCHEDULE",
      subtitle: "Today's Classes",
    },
    timer: {
      title: "WORKOUT TIMER",
      subtitle: "Stay On Track",
      stopwatch: "Stopwatch",
      countdown: "Countdown",
    },
    contact: {
      title: "CONTACT US",
      subtitle: "Get In Touch",
      name: "Your Name",
      email: "Email",
      message: "Message",
      send: "Send Message",
      success: "Message sent! We'll get back to you soon.",
    },
  },
  tr: {
    nav: { home: "Ana Sayfa", pricing: "Fiyatlar", training: "Antrenman", booking: "Rezervasyon", progress: "İlerleme", profile: "Profil", admin: "Yönetim" },
    hero: {
      title: "VÜCUDUNU DÖNÜŞTÜR",
      subtitle: "POTANSİYELİNİ ORTAYA ÇIKAR",
      description: "En gelişmiş fitness tesisi, son teknoloji ekipman, uzman eğitmenler ve sınırları zorlayan bir toplulukla tanışın.",
      cta: "Yolculuğuna Başla",
      secondary: "Planları Gör",
    },
    features: {
      title: "NEDEN BİZ",
      subtitle: "Fitness hedeflerinize ulaşmak için ihtiyacınız olan her şey",
      items: [
        { title: "Akıllı Antrenman", desc: "İlerlemenize ve hedeflerinize uyum sağlayan yapay zeka destekli antrenman planları" },
        { title: "Uzman Koçlar", desc: "10+ yıl deneyimli sertifikalı eğitmenler hizmetinizde" },
        { title: "Beslenme Planları", desc: "Profesyonel diyetisyenler tarafından tasarlanmış özel yemek planları" },
        { title: "7/24 Erişim", desc: "İstediğiniz zaman kesintisiz tesis erişimi" },
        { title: "Toparlanma Alanı", desc: "Optimal toparlanma için kriyoterapi, sauna ve masaj hizmetleri" },
        { title: "Topluluk", desc: "Meydan okumalara katılın, arkadaşlarınızla yarışın ve birlikte kutlayın" },
      ],
    },
    pricing: {
      title: "ÜYELİK PLANLARI",
      subtitle: "Yaşam tarzınıza uygun planı seçin",
      monthly: "Aylık",
      yearly: "Yıllık",
      popular: "En Popüler",
      cta: "Başla",
      plans: [
        { name: "Başlangıç", price: 29, yearlyPrice: 290, features: ["Spor Salonu Erişimi", "Temel Ekipman", "Soyunma Odası", "Ücretsiz WiFi"] },
        { name: "Pro", price: 59, yearlyPrice: 590, features: ["Başlangıç'taki her şey", "Grup Dersleri", "Kişisel Eğitmen (2x/ay)", "Beslenme Planı", "Sauna Erişimi"] },
        { name: "Elite", price: 99, yearlyPrice: 990, features: ["Pro'daki her şey", "Sınırsız PT Seansı", "Toparlanma Alanı", "Öncelikli Rezervasyon", "Misafir Kartı (2/ay)", "Özel Programlar"] },
      ],
    },
    training: {
      title: "ANTRENMAN PLANLARI",
      subtitle: "Her seviye için yapılandırılmış programlar",
      plans: [
        { name: "Kas Geliştirme", duration: "12 hafta", level: "Orta", days: "5 gün/hafta", desc: "Hipertrofiyi maksimize etmek için tasarlanmış program" },
        { name: "Yağ Yakıcı", duration: "8 hafta", level: "Tüm Seviyeler", days: "4 gün/hafta", desc: "Güç çalışmasıyla birleştirilmiş yüksek yoğunluklu interval antrenman" },
        { name: "Güç Temeli", duration: "16 hafta", level: "Başlangıç", days: "3 gün/hafta", desc: "Bileşik hareketlerle sağlam bir temel oluşturun" },
        { name: "Atletik Performans", duration: "10 hafta", level: "İleri", days: "6 gün/hafta", desc: "Yarışmacı sporcular için spora özel antrenman" },
      ],
    },
    booking: {
      title: "SEANS REZERVASYONU",
      subtitle: "Dersler ve kişisel antrenmanlar için yerinizi ayırtın",
      date: "Tarih Seçin",
      time: "Saat Seçin",
      type: "Seans Türü",
      trainer: "Eğitmen Seçin",
      book: "Rezervasyon Yap",
      upcoming: "Yaklaşan Rezervasyonlar",
      types: ["Kişisel Antrenman", "Grup Dersi", "Yoga", "Boks", "CrossFit", "Yüzme"],
      trainers: ["Alex Johnson", "Maria Garcia", "David Kim", "Sarah Lee"],
    },
    progress: {
      title: "İLERLEMENİZ",
      subtitle: "Fitness yolculuğunuzu takip edin",
      weight: "Kilo (kg)",
      workouts: "Antrenmanlar",
      calories: "Yakılan Kalori",
      streak: "Gün Serisi",
      thisWeek: "Bu Hafta",
      bodyMetrics: "Vücut Ölçüleri",
      achievements: "Başarılar",
    },
    profile: {
      title: "PROFİLİM",
      name: "Ad Soyad",
      email: "E-posta",
      phone: "Telefon",
      membership: "Üyelik",
      joined: "Üyelik Tarihi",
      save: "Değişiklikleri Kaydet",
      stats: "İstatistiklerim",
      goals: "Hedeflerim",
    },
    admin: {
      title: "YÖNETİM PANELİ",
      members: "Toplam Üye",
      revenue: "Aylık Gelir",
      bookings: "Aktif Rezervasyonlar",
      classes: "Bugünkü Dersler",
      recentMembers: "Son Üyeler",
      overview: "Gelir Özeti",
      loginTitle: "Yönetici Girişi",
      loginSubtitle: "Devam etmek için bilgilerinizi girin",
      loginSuccess: "Hoş geldiniz, Yönetici!",
      loginError: "Geçersiz kimlik bilgileri",
      username: "Kullanıcı Adı",
      password: "Şifre",
      loginBtn: "Giriş Yap",
      logout: "Çıkış",
    },
    footer: {
      tagline: "Vücudunu dönüştür, hayatını dönüştür.",
      quickLinks: "Hızlı Linkler",
      contact: "İletişim",
      followUs: "Bizi Takip Edin",
      rights: "Tüm hakları saklıdır.",
    },
    testimonials: {
      title: "REFERANSLAR",
      subtitle: "Üyelerimiz Ne Diyor",
    },
    bmi: {
      title: "VKİ HESAPLAYICI",
      subtitle: "Vücudunuzu Tanıyın",
      calculate: "VKİ'nizi Hesaplayın",
      desc: "Vücut Kitle İndeksi",
      heightLabel: "Boy (cm)",
      weightLabel: "Kilo (kg)",
      calculateBtn: "Hesapla",
      yourBmi: "VKİ'niz",
      underweight: "Zayıf",
      normal: "Normal",
      overweight: "Kilolu",
      obese: "Obez",
    },
    schedule: {
      title: "DERS PROGRAMI",
      subtitle: "Bugünkü Dersler",
    },
    timer: {
      title: "ANTRENMAN ZAMANLAYICISI",
      subtitle: "Zamanı Takip Et",
      stopwatch: "Kronometre",
      countdown: "Geri Sayım",
    },
    contact: {
      title: "İLETİŞİM",
      subtitle: "Bize Ulaşın",
      name: "Adınız",
      email: "E-posta",
      message: "Mesaj",
      send: "Mesaj Gönder",
      success: "Mesaj gönderildi! En kısa sürede dönüş yapacağız.",
    },
  },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: typeof translations.en;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(() => {
    return (localStorage.getItem("gym-lang") as Language) || "en";
  });

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem("gym-lang", lang);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t: translations[language] }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
};
