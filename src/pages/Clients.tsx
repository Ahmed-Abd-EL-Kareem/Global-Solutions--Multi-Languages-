import { useTranslation } from "react-i18next";
import Layout from "@/components/layout/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ChevronLeft, ChevronRight } from "lucide-react";
// Import SVG assets
import testimonial1Img from "/assets/testimonial1.svg";
import testimonial2Img from "/assets/testimonial2.svg";
import testimonial3Img from "/assets/testimonial3.svg";
import testimonial4Img from "/assets/testimonial4.svg";
import testimonial5Img from "/assets/testimonial5.svg";
import testimonial6Img from "/assets/testimonial6.svg";
import partner1Img from "/assets/partner1.svg";
import partner2Img from "/assets/partner2.svg";
import partner3Img from "/assets/partner3.svg";
import partner4Img from "/assets/partner4.svg";
import partner5Img from "/assets/partner5.svg";
import partner6Img from "/assets/partner6.svg";
import partner7Img from "/assets/partner7.svg";
import partner8Img from "/assets/partner8.svg";
import caseStudy1Img from "/assets/case-study-1.svg";
import caseStudy2Img from "/assets/case-study-2.svg";
import caseStudy3Img from "/assets/case-study-3.svg";

const ClientsPage = () => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === "ar";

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
    { name: "TechCorp International", logo: partner1Img },
    { name: "AutoElite Group", logo: partner2Img },
    { name: "Global Trade Solutions", logo: partner3Img },
    { name: "Digital Innovators", logo: partner4Img },
    { name: "Luxury Motors", logo: partner5Img },
    { name: "E-Commerce Leaders", logo: partner6Img },
    { name: "App Developers Alliance", logo: partner7Img },
    { name: "International Shipping Co.", logo: partner8Img },
  ];

  return (
    <Layout>
      <section className="py-16 md:py-20 bg-primary/5">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              {t("clients.title")}
            </h1>
            <p className="text-lg text-muted-foreground">
              {t("clients.intro")}
            </p>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-12 md:py-16">
        <div className="container">
          <h2 className="text-3xl font-bold mb-10 text-center">Our Partners</h2>
          <p className="text-center text-muted-foreground max-w-3xl mx-auto mb-12">
            {t("clients.partnersIntro")}
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {partnerLogos.map((partner, index) => (
              <div key={index} className="flex flex-col items-center">
                <div className="bg-white p-6 rounded-lg shadow-md flex items-center justify-center h-40 w-full mb-4">
                  <img
                    src={partner.logo}
                    alt={partner.name}
                    className="max-w-full max-h-full"
                  />
                </div>
                <h3 className="text-center font-medium">{partner.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-12 md:py-16 bg-muted/30">
        <div className="container">
          <h2 className="text-3xl font-bold mb-10 text-center">
            {t("newContent.testimonials.title")}
          </h2>
          <p className="text-center text-muted-foreground max-w-3xl mx-auto mb-12">
            {t("newContent.testimonials.subtitle")}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <Card
                key={testimonial.id}
                className="h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-white to-muted/30"
              >
                <CardContent className="p-6 flex flex-col h-full relative">
                  {/* Quote Icon */}
                  <div className="absolute top-4 right-4 text-primary/20">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1.008-.688-1-2z" />
                      <path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3z" />
                    </svg>
                  </div>

                  <div className="flex items-center gap-1 mb-4">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <svg
                        key={i}
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill={i < testimonial.stars ? "currentColor" : "none"}
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className={
                          i < testimonial.stars
                            ? "text-yellow-400"
                            : "text-gray-200"
                        }
                      >
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                      </svg>
                    ))}
                  </div>

                  <blockquote className="text-muted-foreground italic mb-6 flex-grow text-base leading-relaxed">
                    "{testimonial.quote}"
                  </blockquote>

                  <div className="flex items-center pt-4 border-t border-muted">
                    <Avatar className="h-12 w-12 mr-4 ring-2 ring-primary/10">
                      <AvatarImage
                        src={testimonial.image}
                        alt={testimonial.name}
                      />
                      <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                        {testimonial.name.substring(0, 2)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {testimonial.company}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Preview */}
      <section className="py-12 md:py-16">
        <div className="container">
          <h2 className="text-3xl font-bold mb-10 text-center">Case Studies</h2>
          <p className="text-center text-muted-foreground max-w-3xl mx-auto mb-12">
            {t("clients.caseStudiesIntro")}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="rounded-lg overflow-hidden shadow-md">
              <img
                src={caseStudy1Img}
                alt="Automotive Case Study"
                className="w-full h-48 object-contain bg-white p-4"
              />
              <div className="p-6 bg-white">
                <h3 className="text-xl font-semibold mb-2">
                  {t("clients.caseStudy1.title")}
                </h3>
                <p className="text-muted-foreground mb-4">
                  {t("clients.caseStudy1.description")}
                </p>
                <p className="text-sm font-medium text-primary">
                  {t("clients.caseStudy1.category")}
                </p>
              </div>
            </div>

            <div className="rounded-lg overflow-hidden shadow-md">
              <img
                src={caseStudy2Img}
                alt="App Development Case Study"
                className="w-full h-48 object-contain bg-white p-4"
              />
              <div className="p-6 bg-white">
                <h3 className="text-xl font-semibold mb-2">
                  {t("clients.caseStudy2.title")}
                </h3>
                <p className="text-muted-foreground mb-4">
                  {t("clients.caseStudy2.description")}
                </p>
                <p className="text-sm font-medium text-primary">
                  {t("clients.caseStudy2.category")}
                </p>
              </div>
            </div>

            <div className="rounded-lg overflow-hidden shadow-md">
              <img
                src={caseStudy3Img}
                alt="E-Commerce Case Study"
                className="w-full h-48 object-contain bg-white p-4"
              />
              <div className="p-6 bg-white">
                <h3 className="text-xl font-semibold mb-2">
                  {t("clients.caseStudy3.title")}
                </h3>
                <p className="text-muted-foreground mb-4">
                  {t("clients.caseStudy3.description")}
                </p>
                <p className="text-sm font-medium text-primary">
                  {t("clients.caseStudy3.category")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ClientsPage;
