import heroBg from "@/assets/hero-bg.jpg";
import { Button } from "./ui/button";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img src={heroBg} alt="Luxury interior with rug" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-background/80" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-transparent to-background" />
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 text-center">
        <p
          className="text-muted-foreground text-xs sm:text-sm tracking-[0.3em] uppercase mb-4 sm:mb-6 animate-fade-up"
          style={{ animationDelay: "0.2s" }}
        >
          Luxury Handcrafted Rugs
        </p>
        <h1
          className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold text-foreground mb-4 sm:mb-6 animate-fade-up leading-tight"
          style={{ animationDelay: "0.4s" }}
        >
          Ruggle<span className="text-muted-foreground">Up.</span>
        </h1>
        <p
          className="text-muted-foreground text-base sm:text-lg md:text-xl max-w-xl mx-auto mb-8 sm:mb-10 font-body font-light animate-fade-up px-4"
          style={{ animationDelay: "0.6s" }}
        >
          Where artistry meets comfort. Discover curated collections of handwoven masterpieces.
        </p>
        <div
          className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up px-4"
          style={{ animationDelay: "0.8s" }}
        >
          <a href="https://uk.trustpilot.com/review/ruggleup.com?utm_medium=trustbox&utm_source=MicroCombo" target="_blank" rel="noopener noreferrer">
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/80 hover:scale-105 transition-all duration-300 text-sm tracking-widest uppercase px-8 sm:px-10 py-5 sm:py-6 rounded-none font-body shadow-lg hover:shadow-xl"
            >
              Trustpilot
            </Button>
          </a>
          <a href="https://share.google/VIBudmW6NuyKoKJ9L" target="_blank" rel="noopener noreferrer">
            <Button
              size="lg"
              variant="outline"
              className="border-foreground/20 text-foreground hover:bg-foreground hover:text-background hover:scale-105 transition-all duration-300 text-sm tracking-widest uppercase px-8 sm:px-10 py-5 sm:py-6 rounded-none font-body"
            >
              Google Reviews
            </Button>
          </a>
          <a href="https://g.page/r/CZ9aGtSpnzkzEBM/review" target="_blank" rel="noopener noreferrer">
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/80 hover:scale-105 transition-all duration-300 text-sm tracking-widest uppercase px-8 sm:px-10 py-5 sm:py-6 rounded-none font-body shadow-lg hover:shadow-xl"
            >
              Leave a Review
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
