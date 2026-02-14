import { useEffect, useState, useCallback } from "react";
import { Card, CardContent } from "../components/ui/card";
import { ChevronLeft, ChevronRight } from "lucide-react";
import rug1 from "@/assets/rug1.jpg";
import rug2 from "@/assets/rug2.jpg";
import rug3 from "@/assets/rug3.jpg";
import rug4 from "@/assets/rug4.jpg";
import rug5 from "@/assets/rug5.jpg";

const testimonials = [
  {
    images: [rug1, rug3, rug5],
    quote: "Wow!! When i take professional pics of the room, ill post them.",
    author: "Nikki Levy",
    role: "Creative Director (Nikki Levy Interiors)",
  },
  {
    images: [rug2, rug4, rug1],
    quote: "Communication was prompt and efficient during both the pre-sale and design phases. Production and delivery were timely. The product is high quality and Ruggleup will be our first choice for future custom rug projects.",
    author: "Randy J Wilda",
    role: "Customer",
  },
  {
    images: [rug3, rug5, rug2],
    quote: "Looks Amazing , Thank You.",
    author: "Hayley D`Amico",
    role: "Customer",
  },
  {
    images: [rug4, rug1, rug3],
    quote: "The rug is absolutely fantastic. The quality and thickness is great, as is the non-stick coating. I would highly recommend your services to anyone.",
    author: "Adam Curfey",
    role: "Customer",
  },
  {
    images: [rug5, rug2, rug4],
    quote: "I just wanted to say thank you for the last rug. It's taken a while to get a photo but here you are. It's beautiful. Please thank the makers.",
    author: "Laura Derby",
    role: "Customer",
  },
  {
    images: [rug1, rug3, rug5],
    quote: "Looks Amazing!! Tied the whole room together. I would love to create one for our living room next too.",
    author: "Samantha Busch",
    role: "Customer",
  },
  {
    images: [rug2, rug4, rug1],
    quote: "Love it! I'm so relieved! Thank You!",
    author: "Kimberly Stargatt",
    role: "Customer",
  },
  {
    images: [rug3, rug5, rug2],
    quote: "Actually, much better than I expected. Well worth the price. Arrived sooner than first estimated. Room is transformed by addition of this rug. Beautiful- I can't stop looking at it- really. Thank you.",
    author: "Louis J Tasillo Jr.y",
    role: "Customer",
  },
  {
    images: [rug4, rug1, rug3],
    quote: "This is a great company to go to if you would like a custom rug design! They kept in good communication throughout, and the final rug made a great birthday present, especially for someone who likes art.",
    author: "Aditi Talati",
    role: "Customer",
  },
  {
    images: [rug5, rug2, rug4],
    quote: "I’m incredibly impressed with the Customer Service and quality of product from RuggleUp. They called me personally to find a way to work within my budget and specifications. The whole experience was beyond my expectations. I’m so happy with my new rug and I can’t wait to tell others about RuggleUp. I’ll certainly be using them again the future. They went above and beyond!",
    author: "Jennifer McGinnis",
    role: "Customer",
  },
  {
    images: [rug1, rug3, rug5],
    quote: "I found them on the internet and I don't regret! The rug came exactly as I expected! Great Job! I would definitely recommend Ruggleup.",
    author: "Alfredo Castroneves",
    role: "Customer",
  },
  {
    images: [rug2, rug4, rug1],
    quote: "I love their express service they had this made in just 16 days, just when I had an important event.",
    author: "Ryan Kage",
    role: "Customer",
  },
  {
    images: [rug3, rug5, rug2],
    quote: "Value for every penny....Wish I knew about them before doing my whole house.",
    author: "Ekaterina Germany",
    role: "Customer",
  },
  {
    images: [rug4, rug1, rug3],
    quote: "Perfect match to my colors.",
    author: "Penny J Spain",
    role: "Customer",
  },
  {
    images: [rug5, rug2, rug4],
    quote: "Jon and Al, have been patient and helpful throughout. Helped me design, then decided the colors and quality sent samples. Then produced rugs for my 6 storey Hotel in less than three months. Couldn't ask for more.",
    author: "A Mussani Group",
    role: "Customer",
  },
  {
    images: [rug3, rug5, rug2],
    quote: "It's gorgeous! Just what we ordered. The thick weave with attached nonskid bottom is perfect to connect the rug to a tile flooring. The colors reflect well what we had hoped in shades and",
    author: "Steven Barney",
    role: "Customer",
  },
  {
    images: [rug4, rug1, rug3],
    quote: "It’s gorgeous and so plush and soft.",
    author: "Kim Burgener",
    role: "Customer",
  },
  {
    images: [rug5, rug2, rug4],
    quote: "This is awesome, just like I wanted it, the wool is so soft, and the colors match to my blinds like I asked for. Very happy.",
    author: "Lauren Moore",
    role: "Customer",
  },
  {
    images: [rug1, rug3, rug5],
    quote: "My office looks complete with our logo rug made by RuggleUp. Its a great company to work with.",
    author: "Aaron",
    role: "Customer",
  },
  {
    images: [rug2, rug4, rug1],
    quote: "The rug is just beautiful and adds an amazing splash of color. ITS GORGEOUS!! Thank you so much.",
    author: "K Burgener",
    role: "Customer",
  },
  {
    images: [rug3, rug5, rug2],
    quote: "Thank you. I really appreciate everything. I love your company.",
    author: "Deanna",
    role: "Customer",
  },
  {
    images: [rug4, rug1, rug3],
    quote: "Please thank all your team for a fabulous carpet, made exactly to my dimensions. We’re very pleased with the quality it and looks really sumptuous. Best wishes.",
    author: "Gaynor",
    role: "Customer",
  },
  {
    images: [rug5, rug2, rug4],
    quote: "It’s in pride of place in our newly decorated hall. We absolutely love it and the quality is impeccable. Many thanks.",
    author: "Karen",
    role: "Customer",
  },
];

const ImageCarousel = ({ images }: { images: string[] }) => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <div className="relative w-full aspect-[4/3] overflow-hidden rounded-t-lg">
      {images.map((img, i) => (
        <img
          key={i}
          src={img}
          alt="Rug showcase"
          className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out"
          style={{ opacity: i === current ? 1 : 0 }}
        />
      ))}
    </div>
  );
};

const TestimonialCarousel = () => {
  const [active, setActive] = useState(0);
  const total = testimonials.length;

  const next = useCallback(() => {
    setActive((prev) => (prev + 1) % total);
  }, [total]);

  const prev = useCallback(() => {
    setActive((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    const timer = setInterval(next, 8000);
    return () => clearInterval(timer);
  }, [next]);

  const getIndex = (offset: number) => (active + offset + total) % total;

  return (
    <section className="relative py-20 sm:py-28 md:py-36 bg-background overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-12 sm:mb-16">
          <p className="text-muted-foreground text-xs tracking-[0.3em] uppercase mb-3 sm:mb-4">
            What Our Clients Say
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground">
            Testimonials
          </h2>
        </div>

        {/* Carousel */}
        <div className="relative flex items-center justify-center gap-4 sm:gap-6 md:gap-8 min-h-[420px] sm:min-h-[480px]">
          {/* Prev Button */}
          <button
            onClick={prev}
            className="absolute left-0 sm:left-4 z-20 p-2 rounded-full border border-border bg-card/80 backdrop-blur-sm hover:bg-foreground hover:text-background transition-all duration-300 hover:scale-110"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Cards Container */}
          <div className="flex items-center justify-center w-full max-w-5xl mx-auto">
            {[-1, 0, 1].map((offset) => {
              const index = getIndex(offset);
              const t = testimonials[index];
              const isActive = offset === 0;

              return (
                <div
                  key={`${offset}-${index}`}
                  className={`transition-all duration-700 ease-in-out ${
                    isActive
                      ? "z-10 scale-100 opacity-100 w-full sm:w-[380px] md:w-[420px] mx-2"
                      : "z-0 scale-[0.85] opacity-40 blur-[2px] hidden sm:block w-[300px] md:w-[340px] mx-1"
                  }`}
                >
                  <Card
                    className={`overflow-hidden border-border/50 bg-card shadow-md transition-all duration-500 ${
                      isActive
                        ? "shadow-2xl ring-1 ring-foreground/10"
                        : "shadow-sm"
                    }`}
                  >
                    <ImageCarousel images={t.images} />
                    <CardContent className="p-5 sm:p-6">
                      <p className="font-display text-base sm:text-lg text-foreground font-light italic leading-relaxed mb-4">
                        "{t.quote}"
                      </p>
                      <div>
                        <p className="text-foreground text-sm font-body font-medium tracking-wide">
                          {t.author}
                        </p>
                        <p className="text-muted-foreground text-xs font-body tracking-wider uppercase mt-0.5">
                          {t.role}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              );
            })}
          </div>

          {/* Next Button */}
          <button
            onClick={next}
            className="absolute right-0 sm:right-4 z-20 p-2 rounded-full border border-border bg-card/80 backdrop-blur-sm hover:bg-foreground hover:text-background transition-all duration-300 hover:scale-110"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                i === active
                  ? "bg-foreground w-6"
                  : "bg-muted-foreground/30 hover:bg-muted-foreground/60"
              }`}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialCarousel;
