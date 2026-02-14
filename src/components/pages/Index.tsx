// import Navbar from "";
// import HeroSection from "@/components/HeroSection";
// import FloatingRugs from "@/components/FloatingRugs";
// import TestimonialCarousel from "@/components/TestimonialCarousel";
import Footer from "@/components/Footer";
import Navbar from "../Navbar";
import TestimonialCarousel from "../TestimonialCarousel";
import HeroSection from "../HeroSection";

const Index = () => {
  return (
    <div className="relative min-h-screen bg-background overflow-hidden">
      <Navbar />
      {/* <FloatingRugs /> */}
      <HeroSection />
      <TestimonialCarousel />
      <Footer />
    </div>
  );
};

export default Index;
