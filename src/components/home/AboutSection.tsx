import { useTranslation } from "react-i18next";
import { ShieldCheck, Globe, Lightbulb } from "lucide-react";
// Import directly from public assets
import aboutImage from "/assets/about-image.jpg";

const AboutSection = () => {
  const { t } = useTranslation();

  return (
    <section className="py-16 md:py-24 bg-muted/50" id="about">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">
              {t("about.title")}
            </h2>

            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-semibold mb-2">
                  {t("about.history")}
                </h3>
                <p className="text-muted-foreground">
                  {t("about.historyText")}
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-2">
                  {t("about.vision")}
                </h3>
                <p className="text-muted-foreground">{t("about.visionText")}</p>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-2">
                  {t("about.mission")}
                </h3>
                <p className="text-muted-foreground">
                  {t("about.missionText")}
                </p>
              </div>
            </div>
          </div>

          <div>
            <div className="relative rounded-lg overflow-hidden aspect-video">
              <img
                src={aboutImage}
                alt="Company Office"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="mt-12">
              <h3 className="text-xl font-semibold mb-4">
                {t("about.values")}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="flex flex-col items-center text-center p-4 bg-white rounded-lg shadow-sm">
                  <ShieldCheck className="h-8 w-8 text-primary mb-2" />
                  <h4 className="font-semibold mb-1">{t("about.trust")}</h4>
                  <p className="text-xs text-muted-foreground">
                    {t("newContent.tagline2")}
                  </p>
                </div>

                <div className="flex flex-col items-center text-center p-4 bg-white rounded-lg shadow-sm">
                  <Globe className="h-8 w-8 text-primary mb-2" />
                  <h4 className="font-semibold mb-1">{t("about.global")}</h4>
                  <p className="text-xs text-muted-foreground">
                    {t("newContent.tagline3")}
                  </p>
                </div>

                <div className="flex flex-col items-center text-center p-4 bg-white rounded-lg shadow-sm">
                  <Lightbulb className="h-8 w-8 text-primary mb-2" />
                  <h4 className="font-semibold mb-1">
                    {t("about.innovation")}
                  </h4>
                  <p className="text-xs text-muted-foreground">
                    {t("newContent.tagline4")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
