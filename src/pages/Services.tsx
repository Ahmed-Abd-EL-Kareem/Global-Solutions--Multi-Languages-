import { useTranslation } from 'react-i18next';
import Layout from '@/components/layout/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
// Import images
import autoTradeImg from '/assets/auto-trade.svg';
import appDevImg from '/assets/app-dev.svg';
import eCommerceImg from '/assets/e-commerce.svg';

const ServicesPage = () => {
  const { t } = useTranslation();

  return (
    <Layout>
      <section className="py-16 md:py-20 bg-primary/5">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">{t('services.title')}</h1>
            <p className="text-lg text-muted-foreground">
              {t('services.intro')}
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container">
          <Tabs defaultValue="auto-trade" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="auto-trade">{t('services.autoTrade.title')}</TabsTrigger>
              <TabsTrigger value="app-dev">{t('services.appDev.title')}</TabsTrigger>
              <TabsTrigger value="e-commerce">{t('services.eCommerce.title')}</TabsTrigger>
            </TabsList>
            
            {/* Auto Trade Services */}
            <TabsContent value="auto-trade" className="py-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-12">
                <div>
                  <h2 className="text-3xl font-bold mb-6">{t('services.autoTrade.title')}</h2>
                  <p className="mb-4">
                    {t('services.autoTrade.description')} Our automotive division specializes in connecting buyers and sellers 
                    across global markets, handling all aspects of vehicle trading to ensure a seamless experience.
                  </p>
                  <p>
                    With extensive industry knowledge and established relationships with manufacturers, dealers, and logistics partners,
                    we provide end-to-end solutions that simplify complex international automotive transactions.
                  </p>
                </div>
                <div className="aspect-video rounded-lg overflow-hidden shadow-xl">
                  <img 
                    src={autoTradeImg} 
                    alt="Automotive Trading Services" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              
              <h3 className="text-2xl font-bold mb-6 text-center">Our Automotive Services</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Import & Export</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p>Comprehensive vehicle sourcing, purchasing, and international shipping services with full documentation handling.</p>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle>Customs Clearance</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p>Expert handling of customs documentation, duties, and regulatory compliance to ensure smooth border processing.</p>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle>Distribution & Logistics</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p>End-to-end logistics solutions including warehousing, inventory management, and final delivery to dealerships or end customers.</p>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
            
            {/* App Development Services */}
            <TabsContent value="app-dev" className="py-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-12">
                <div className="order-2 lg:order-1 aspect-video rounded-lg overflow-hidden shadow-xl">
                  <img 
                    src={appDevImg} 
                    alt="App Development Services" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="order-1 lg:order-2">
                  <h2 className="text-3xl font-bold mb-6">{t('services.appDev.title')}</h2>
                  <p className="mb-4">
                    {t('services.appDev.description')} Our team of experienced developers creates robust, 
                    user-friendly applications that help businesses streamline operations and engage customers.
                  </p>
                  <p>
                    From initial concept to deployment and maintenance, we provide full-cycle development services 
                    tailored to your specific requirements, ensuring your technology solutions drive real business value.
                  </p>
                </div>
              </div>
              
              <h3 className="text-2xl font-bold mb-6 text-center">Our Technology Services</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Mobile App Development</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p>Custom iOS and Android applications with intuitive interfaces, robust functionality, and seamless performance.</p>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle>Web Development</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p>Responsive, SEO-friendly websites and web applications that deliver exceptional user experiences across all devices.</p>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle>Custom Software Solutions</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p>Tailored software development to address specific business challenges, improve efficiency, and drive growth.</p>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
            
            {/* E-Commerce Services */}
            <TabsContent value="e-commerce" className="py-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-12">
                <div>
                  <h2 className="text-3xl font-bold mb-6">{t('services.eCommerce.title')}</h2>
                  <p className="mb-4">
                    {t('services.eCommerce.description')} We build comprehensive e-commerce ecosystems that connect 
                    businesses with consumers and other businesses globally.
                  </p>
                  <p>
                    Our solutions integrate seamlessly with your existing operations, providing the tools and infrastructure 
                    needed to establish and grow your digital commerce presence in today's competitive marketplace.
                  </p>
                </div>
                <div className="aspect-video rounded-lg overflow-hidden shadow-xl">
                  <img 
                    src={eCommerceImg} 
                    alt="E-Commerce Services" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              
              <h3 className="text-2xl font-bold mb-6 text-center">Our E-Commerce Solutions</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>B2B & B2C Platforms</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p>Custom-built online marketplaces and storefronts that cater to both business clients and end consumers.</p>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle>Payment Solutions</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p>Secure, multi-currency payment gateways with fraud protection and support for various payment methods.</p>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle>Inventory & Shipping</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p>Integrated inventory management systems and global shipping solutions to optimize your supply chain.</p>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-muted/30">
        <div className="container">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold mb-4">Our Service Process</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {t('services.processTitle')}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xl font-bold mx-auto mb-4">1</div>
              <h3 className="text-lg font-semibold mb-2">Consultation</h3>
              <p className="text-sm text-muted-foreground">We begin by understanding your specific needs, goals, and challenges.</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xl font-bold mx-auto mb-4">2</div>
              <h3 className="text-lg font-semibold mb-2">Strategy Development</h3>
              <p className="text-sm text-muted-foreground">Our experts create a tailored plan designed to achieve your objectives.</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xl font-bold mx-auto mb-4">3</div>
              <h3 className="text-lg font-semibold mb-2">Implementation</h3>
              <p className="text-sm text-muted-foreground">We execute the strategy with precision, keeping you informed at every step.</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xl font-bold mx-auto mb-4">4</div>
              <h3 className="text-lg font-semibold mb-2">Support & Optimization</h3>
              <p className="text-sm text-muted-foreground">Ongoing support and continuous improvement to maximize long-term results.</p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ServicesPage;