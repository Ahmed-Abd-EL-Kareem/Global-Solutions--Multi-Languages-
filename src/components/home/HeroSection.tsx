import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
// Import directly from public assets
import heroImage from "/assets/hero-image.svg";

const HeroSection = () => {
  const { t } = useTranslation();

  return (
    <section className="relative bg-gradient-to-br from-blue-600 to-blue-900 text-white py-20 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-grid-white/[0.05] bg-[length:30px_30px]" />

      {/* Hero image overlay with direct import */}
      <div className="absolute inset-0 opacity-20">
        <img
          src={heroImage}
          alt="Global Business"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="container relative z-10">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="text-center md:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
              {t("hero.title")}
            </h1>

            <p className="text-xl md:text-2xl opacity-90 mb-8 max-w-2xl mx-auto md:mx-0 animate-in fade-in slide-in-from-bottom-4 delay-150 duration-700">
              {t("newContent.tagline1")}
            </p>

            <div className="flex flex-wrap justify-center md:justify-start gap-4 animate-in fade-in slide-in-from-bottom-4 delay-300 duration-700">
              <Button
                size="lg"
                className="gap-2 bg-white text-blue-700 hover:bg-blue-50"
              >
                {t("hero.button")}
                <ArrowRight size={16} />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-black hover:bg-white/10"
              >
                {t("header.about")}
              </Button>
            </div>
          </div>

          <div className="hidden md:block">
            <img
              src={heroImage}
              alt="Global Business Solutions"
              className="w-full h-auto max-h-[400px] object-contain animate-in fade-in slide-in-from-right-8 duration-700"
            />
          </div>
        </div>
      </div>

      <div className="absolute -bottom-16 left-1/2 transform -translate-x-1/2 w-full max-w-7xl">
        <div className="h-16 bg-gradient-to-b from-transparent to-background"></div>
      </div>
    </section>
  );
};

export default HeroSection;
