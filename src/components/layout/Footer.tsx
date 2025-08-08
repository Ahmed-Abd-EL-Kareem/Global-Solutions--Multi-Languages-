import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";

const Footer = () => {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-2">
              <img
                src="/images/Logo.jpg"
                alt="Company Logo"
                className="h-8 w-auto"
              />
              <span className="font-bold">Global Solutions</span>
            </Link>
            <p className="text-sm opacity-90 max-w-xs">
              {t("about.visionText")}
            </p>
          </div>

          <div>
            <h3 className="font-bold mb-4">{t("header.about")}</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/about" className="hover:underline">
                  {t("header.about")}
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:underline">
                  {t("header.services")}
                </Link>
              </li>
              <li>
                <Link to="/clients" className="hover:underline">
                  {t("header.clients")}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-4">{t("services.title")}</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/services#auto-trade" className="hover:underline">
                  {t("services.autoTrade.title")}
                </Link>
              </li>
              <li>
                <Link to="/services#app-dev" className="hover:underline">
                  {t("services.appDev.title")}
                </Link>
              </li>
              <li>
                <Link to="/services#e-commerce" className="hover:underline">
                  {t("services.eCommerce.title")}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-4">{t("contact.title")}</h3>
            <ul className="space-y-2 text-sm">
              <li>{t("footer.address")}: 123 Business Avenue, Dubai, UAE</li>
              <li>{t("newContent.email")}: info@global-solutions.com</li>
              <li>Tel: +971 4 123 4567</li>
            </ul>
            <div className="flex space-x-4 mt-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <Facebook size={20} className="hover:opacity-80" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <Instagram size={20} className="hover:opacity-80" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} className="hover:opacity-80" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
              >
                <Twitter size={20} className="hover:opacity-80" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center text-sm">
          <p>
            &copy; {currentYear} Global Solutions. {t("footer.rights")}.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="/privacy" className="hover:underline">
              {t("footer.privacy")}
            </Link>
            <Link to="/terms" className="hover:underline">
              {t("footer.terms")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
