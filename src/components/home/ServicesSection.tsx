import { useTranslation } from "react-i18next";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Car, Monitor, ShoppingBag } from "lucide-react";
// Import directly from public assets
import autoTradeIcon from "/assets/case-study-1.svg";
import appDevIcon from "/assets/e-commerce.svg";
import eCommerceIcon from "/assets/e-commerce.svg";

const ServicesSection = () => {
  const { t } = useTranslation();

  const services = [
    {
      id: "auto-trade",
      icon: (
        <img
          src={autoTradeIcon}
          alt="Auto Trade"
          className="h-40 w-40 mb-4 mx-auto"
        />
      ),
      title: t("services.autoTrade.title"),
      description: t("services.autoTrade.description"),
    },
    {
      id: "app-dev",
      icon: (
        <img
          src={appDevIcon}
          alt="App Development"
          className="h-40 w-40 mb-4 mx-auto"
        />
      ),
      title: t("services.appDev.title"),
      description: t("services.appDev.description"),
    },
    {
      id: "e-commerce",
      icon: (
        <img
          src={eCommerceIcon}
          alt="E-Commerce"
          className="h-40 w-40 mb-4 mx-auto"
        />
      ),
      title: t("services.eCommerce.title"),
      description: t("services.eCommerce.description"),
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-background" id="services">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            {t("services.title")}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {t("newContent.comprehensiveSolutions")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service) => (
            <Card
              key={service.id}
              id={service.id}
              className="border-2 hover:border-primary transition-all duration-300"
            >
              <CardHeader className="text-center pt-8">
                <div className="flex justify-center">{service.icon}</div>
                <CardTitle className="mt-2">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-center">{service.description}</p>
              </CardContent>
              <CardFooter className="flex justify-center pb-8">
                <Button variant="outline" className="group">
                  {t("newContent.learnMore")}
                  <ArrowRight
                    size={16}
                    className="ml-2 group-hover:translate-x-1 transition-transform"
                  />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
