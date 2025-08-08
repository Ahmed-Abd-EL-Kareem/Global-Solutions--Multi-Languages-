import { useTranslation } from "react-i18next";
import { Check } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const WhyChooseUsSection = () => {
  const { t } = useTranslation();

  const reasons = [
    {
      id: "strategic",
      title: t("whyUs.strategic"),
      description: t("whyUs.strategicText"),
    },
    {
      id: "partnerships",
      title: t("whyUs.partnerships"),
      description: t("whyUs.partnershipsText"),
    },
    {
      id: "platform",
      title: t("whyUs.platform"),
      description: t("whyUs.platformText"),
    },
    {
      id: "support",
      title: t("whyUs.support"),
      description: t("whyUs.supportText"),
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-primary/10 to-primary/5">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            {t("whyUs.title")}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {t("newContent.discoverDifference")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {reasons.map((reason) => (
            <Card key={reason.id} className="border-none shadow-md">
              <CardContent className="p-6">
                <div className="flex items-start">
                  <div className="flex-shrink-0 mr-4">
                    <div className="rounded-full bg-primary p-2">
                      <Check className="h-5 w-5 text-primary-foreground" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2">
                      {reason.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {reason.description}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-muted-foreground italic max-w-2xl mx-auto">
            {t("newContent.commitmentQuote")}
          </p>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;
