import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import PricingSection from "@/components/PricingSection";
import TrainingPlansSection from "@/components/TrainingPlansSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import BMICalculator from "@/components/BMICalculator";
import ClassSchedule from "@/components/ClassSchedule";
import WorkoutTimer from "@/components/WorkoutTimer";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <FeaturesSection />
      <ClassSchedule />
      <TrainingPlansSection />
      <BMICalculator />
      <PricingSection />
      <WorkoutTimer />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;
