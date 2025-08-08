import { useTranslation } from "react-i18next";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Star,
  Quote,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
} from "lucide-react";
import { useState, useEffect } from "react";
// Import testimonial images
import testimonial1Img from "/assets/testimonial1.svg";
import testimonial2Img from "/assets/testimonial2.svg";
import testimonial3Img from "/assets/testimonial3.svg";
import testimonial4Img from "/assets/testimonial4.svg";
import testimonial5Img from "/assets/testimonial5.svg";
import testimonial6Img from "/assets/testimonial6.svg";
// Import partner logos
import partner1Img from "/assets/partner1.svg";
import partner2Img from "/assets/partner2.svg";
import partner3Img from "/assets/partner3.svg";
import partner4Img from "/assets/partner4.svg";
import partner5Img from "/assets/partner5.svg";
import partner6Img from "/assets/partner6.svg";
import partner7Img from "/assets/partner7.svg";
import partner8Img from "/assets/partner8.svg";

const ClientsSection = () => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === "ar";
  const [currentSlide, setCurrentSlide] = useState(0);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [api, setApi] = useState<any>();
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (!api) {
      return;
    }

    api.on("select", () => {
      setCurrentSlide(api.selectedScrollSnap());
    });
  }, [api]);

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying || isHovered) return;

    const interval = setInterval(() => {
      api?.next();
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, isHovered, api]);

  const testimonials = [
    {
      id: 1,
      name: t("newContent.testimonials.testimonial1.name"),
      company: t("newContent.testimonials.testimonial1.company"),
      image: testimonial1Img,
      quote: t("newContent.testimonials.testimonial1.quote"),
      stars: 5,
    },
    {
      id: 2,
      name: t("newContent.testimonials.testimonial2.name"),
      company: t("newContent.testimonials.testimonial2.company"),
      image: testimonial2Img,
      quote: t("newContent.testimonials.testimonial2.quote"),
      stars: 5,
    },
    {
      id: 3,
      name: t("newContent.testimonials.testimonial3.name"),
      company: t("newContent.testimonials.testimonial3.company"),
      image: testimonial3Img,
      quote: t("newContent.testimonials.testimonial3.quote"),
      stars: 5,
    },
    {
      id: 4,
      name: t("newContent.testimonials.testimonial4.name"),
      company: t("newContent.testimonials.testimonial4.company"),
      image: testimonial4Img,
      quote: t("newContent.testimonials.testimonial4.quote"),
      stars: 4,
    },
    {
      id: 5,
      name: t("newContent.testimonials.testimonial5.name"),
      company: t("newContent.testimonials.testimonial5.company"),
      image: testimonial5Img,
      quote: t("newContent.testimonials.testimonial5.quote"),
      stars: 5,
    },
    {
      id: 6,
      name: t("newContent.testimonials.testimonial6.name"),
      company: t("newContent.testimonials.testimonial6.company"),
      image: testimonial6Img,
      quote: t("newContent.testimonials.testimonial6.quote"),
      stars: 5,
    },
  ];

  const partnerLogos = [
    partner1Img,
    partner2Img,
    partner3Img,
    partner4Img,
    partner5Img,
    partner6Img,
    partner7Img,
    partner8Img,
  ];

  const scrollTo = (index: number) => {
    api?.scrollTo(index);
  };

  const toggleAutoPlay = () => {
    setIsAutoPlaying(!isAutoPlaying);
  };

  return (
    <section
      className="py-16 md:py-24 bg-gradient-to-br from-muted/50 to-background"
      id="clients"
    >
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            {t("newContent.testimonials.title")}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            {t("newContent.testimonials.subtitle")}
          </p>
        </div>

        {/* Partner Logos */}
        <div className="mb-20">
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
            {partnerLogos.map((logo, index) => (
              <div
                key={index}
                className="w-32 h-32 p-6 flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-300 hover:scale-110"
              >
                <img
                  src={logo}
                  alt={`Partner ${index + 1}`}
                  className="max-w-full max-h-full opacity-60 hover:opacity-100 transition-opacity"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div
          className="relative"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <Carousel
            className="w-full"
            data-carousel="testimonials"
            setApi={setApi}
            opts={{
              align: "start",
              loop: true,
            }}
          >
            <CarouselContent>
              {testimonials.map((testimonial, index) => (
                <CarouselItem
                  key={testimonial.id}
                  className="md:basis-1/2 lg:basis-1/3"
                >
                  <Card className="h-full border-0 shadow-lg hover:shadow-2xl transition-all duration-500 bg-gradient-to-br from-white to-muted/30 group transform hover:scale-105 hover:-translate-y-2">
                    <CardContent className="p-8 flex flex-col h-full relative overflow-hidden">
                      {/* Animated Background Pattern */}
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                      {/* Quote Icon with Animation */}
                      <div className="absolute top-4 right-4 text-primary/20 group-hover:text-primary/60 transition-all duration-300 transform group-hover:scale-110">
                        <Quote size={24} />
                      </div>

                      {/* Stars with Enhanced Animation */}
                      <div className="flex items-center gap-1 mb-6">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            size={18}
                            className={`transition-all duration-300 ${
                              i < testimonial.stars
                                ? "fill-yellow-400 text-yellow-400 group-hover:scale-110"
                                : "text-gray-200"
                            }`}
                            style={{
                              animationDelay: `${i * 100}ms`,
                            }}
                          />
                        ))}
                      </div>

                      {/* Quote with Enhanced Typography */}
                      <blockquote className="text-muted-foreground italic mb-6 flex-grow text-base leading-relaxed group-hover:text-foreground transition-all duration-300 relative">
                        <span className="absolute -left-2 top-0 text-4xl text-primary/20 group-hover:text-primary/40 transition-colors duration-300">
                          "
                        </span>
                        <span className="pl-6 block">{testimonial.quote}</span>
                      </blockquote>

                      {/* Author with Enhanced Design */}
                      <div className="flex items-center pt-4 border-t border-muted group-hover:border-primary/30 transition-all duration-300">
                        <Avatar className="h-12 w-12 mr-4 ring-2 ring-primary/10 group-hover:ring-primary/40 transition-all duration-300 transform group-hover:scale-110">
                          <AvatarImage
                            src={testimonial.image}
                            alt={testimonial.name}
                          />
                          <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                            {testimonial.name.substring(0, 2)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <p className="font-semibold text-sm group-hover:text-primary transition-colors duration-300">
                            {testimonial.name}
                          </p>
                          <p className="text-xs text-muted-foreground group-hover:text-muted-foreground/80 transition-colors duration-300">
                            {testimonial.company}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>

            {/* Enhanced Navigation Buttons */}
            <CarouselPrevious
              className={`left-2 bg-white/90 backdrop-blur-sm shadow-lg hover:bg-primary hover:text-primary-foreground transition-all duration-300 transform hover:scale-110 ${
                isRTL ? "hidden" : ""
              }`}
              data-carousel-prev
            />
            <CarouselNext
              className={`right-2 bg-white/90 backdrop-blur-sm shadow-lg hover:bg-primary hover:text-primary-foreground transition-all duration-300 transform hover:scale-110 ${
                isRTL ? "hidden" : ""
              }`}
              data-carousel-next
            />

            {/* Custom Navigation Buttons for RTL Support */}
            <button
              className={`absolute top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-white/90 backdrop-blur-sm shadow-lg hover:bg-primary hover:text-primary-foreground transition-all duration-300 transform hover:scale-110 ${
                isRTL ? "right-2" : "left-2"
              } ${!isRTL ? "hidden" : ""}`}
              onClick={() => {
                const carousel = document.querySelector(
                  '[data-carousel="testimonials"]'
                );
                if (carousel) {
                  const prevButton = carousel.querySelector(
                    "[data-carousel-prev]"
                  ) as HTMLButtonElement;
                  if (prevButton) prevButton.click();
                }
              }}
            >
              {isRTL ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
            </button>

            <button
              className={`absolute top-1/2 -translate-y-1/2 z-10 p-3 rounded-full bg-white/90 backdrop-blur-sm shadow-lg hover:bg-primary hover:text-primary-foreground transition-all duration-300 transform hover:scale-110 ${
                isRTL ? "left-2" : "right-2"
              } ${!isRTL ? "hidden" : ""}`}
              onClick={() => {
                const carousel = document.querySelector(
                  '[data-carousel="testimonials"]'
                );
                if (carousel) {
                  const nextButton = carousel.querySelector(
                    "[data-carousel-next]"
                  ) as HTMLButtonElement;
                  if (nextButton) nextButton.click();
                }
              }}
            >
              {isRTL ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
            </button>
          </Carousel>

          {/* Enhanced Dots Indicator */}
          <div className="flex justify-center mt-8 space-x-3">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => scrollTo(index)}
                className={`relative w-4 h-4 rounded-full transition-all duration-300 transform hover:scale-125 ${
                  currentSlide === index
                    ? "bg-primary scale-125"
                    : "bg-muted hover:bg-primary/50"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              >
                {currentSlide === index && (
                  <div className="absolute inset-0 rounded-full bg-primary animate-ping opacity-20" />
                )}
              </button>
            ))}
          </div>

          {/* Enhanced Controls */}
          <div className="flex justify-center items-center mt-6 space-x-4">
            {/* Auto-play Toggle */}
            <button
              onClick={toggleAutoPlay}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm shadow-md hover:bg-primary hover:text-primary-foreground transition-all duration-300 transform hover:scale-105"
              aria-label={isAutoPlaying ? "Pause auto-play" : "Start auto-play"}
            >
              {isAutoPlaying ? (
                <>
                  <Pause size={16} />
                  <span className="text-sm font-medium">
                    {t("newContent.pause")}
                  </span>
                </>
              ) : (
                <>
                  <Play size={16} />
                  <span className="text-sm font-medium">
                    {t("newContent.autoPlay")}
                  </span>
                </>
              )}
            </button>

            {/* Slide Counter */}
            <div className="text-sm text-muted-foreground bg-white/80 backdrop-blur-sm px-3 py-1 rounded-full shadow-md">
              {isRTL
                ? `${testimonials.length} / ${currentSlide + 1}`
                : `${currentSlide + 1} / ${testimonials.length}`}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClientsSection;
