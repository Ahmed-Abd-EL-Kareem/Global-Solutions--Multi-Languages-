import { useEffect } from 'react';
import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './contexts/LanguageContext';

// Import pages
import IndexPage from './pages/Index';
import AboutPage from './pages/About';
import ServicesPage from './pages/Services';
import ClientsPage from './pages/Clients';
import ContactPage from './pages/Contact';
import NotFoundPage from './pages/NotFound';

// Import i18n configuration
import './i18n';

const queryClient = new QueryClient();

const App = () => {
  // Set page title
  useEffect(() => {
    document.title = 'Global Solutions - Auto Trade, IT & eCommerce';
  }, []);

  return (
    <LanguageProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<IndexPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/clients" element={<ClientsPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </QueryClientProvider>
    </LanguageProvider>
  );
};

export default App;