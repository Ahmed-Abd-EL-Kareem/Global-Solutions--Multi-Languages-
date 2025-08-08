import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from '@/components/ui/sheet';
import { Menu } from 'lucide-react';

const Header = () => {
  const { t } = useTranslation();
  const { language, setLanguage, direction } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  const languages = [
    { code: 'en', name: 'EN' },
    { code: 'ar', name: 'AR' },
    { code: 'zh', name: '中文' },
    { code: 'ms', name: 'MS' },
    { code: 'fr', name: 'FR' },
    { code: 'de', name: 'DE' },
  ];

  const navLinks = [
    { name: t('header.home'), path: '/' },
    { name: t('header.about'), path: '/about' },
    { name: t('header.services'), path: '/services' },
    { name: t('header.clients'), path: '/clients' },
    { name: t('header.contact'), path: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center">
          <Link to="/" className="mr-6 flex items-center space-x-2">
            <img src="/images/Logo.jpg" alt="Company Logo" className="h-8 w-auto" />
            <span className="hidden font-bold sm:inline-block">Global Solutions</span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="text-sm font-medium transition-colors hover:text-primary"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Language Switcher and CTA Button - Desktop */}
        <div className="hidden md:flex items-center gap-4">
          <div className="flex items-center space-x-2">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => setLanguage(lang.code)}
                className={`text-xs px-2 py-1 rounded ${
                  language === lang.code ? 'bg-primary text-primary-foreground' : 'hover:bg-accent'
                }`}
              >
                {lang.name}
              </button>
            ))}
          </div>
          <Button size="sm">{t('header.cta')}</Button>
        </div>

        {/* Mobile Menu */}
        <div className="md:hidden flex items-center">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side={direction === 'rtl' ? 'right' : 'left'}>
              <SheetHeader>
                <SheetTitle>Menu</SheetTitle>
              </SheetHeader>
              <div className="py-4">
                <nav className="flex flex-col space-y-4">
                  {navLinks.map((link) => (
                    <SheetClose asChild key={link.path}>
                      <Link
                        to={link.path}
                        className="block py-2 text-sm font-medium transition-colors hover:text-primary"
                        onClick={() => setIsOpen(false)}
                      >
                        {link.name}
                      </Link>
                    </SheetClose>
                  ))}
                </nav>
              </div>
              <div className="mt-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => setLanguage(lang.code)}
                      className={`text-xs px-3 py-1.5 rounded ${
                        language === lang.code ? 'bg-primary text-primary-foreground' : 'bg-muted hover:bg-accent'
                      }`}
                    >
                      {lang.name}
                    </button>
                  ))}
                </div>
                <SheetClose asChild>
                  <Button className="w-full">{t('header.cta')}</Button>
                </SheetClose>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Header;