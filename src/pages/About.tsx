import { useTranslation } from 'react-i18next';
import Layout from '@/components/layout/Layout';
// Import SVG assets
import companyHistoryImg from '/assets/company-history.svg';
import visionMissionImg from '/assets/vision-mission.svg';

const AboutPage = () => {
  const { t } = useTranslation();

  return (
    <Layout>
      <section className="py-16 md:py-20 bg-primary/5">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">{t('about.title')}</h1>
            <p className="text-lg text-muted-foreground">
              {t('about.intro')}
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">{t('about.history')}</h2>
              <p className="mb-4">
                {t('about.historyText')} Founded with a vision to bridge global markets, 
                our company has evolved from a local enterprise to a recognized international business
                serving clients across continents.
              </p>
              <p className="mb-4">
                With headquarters in Dubai and satellite offices in key global locations, 
                we've positioned ourselves strategically to serve clients worldwide while maintaining 
                the personalized service that has become our hallmark.
              </p>
              <p>
                Our growth has been organic, expanding into complementary business areas 
                based on market needs and our core competencies. This approach has allowed us to build 
                a comprehensive service offering while ensuring we maintain excellence in everything we do.
              </p>
            </div>
            <div className="aspect-video overflow-hidden rounded-lg shadow-xl">
              <img 
                src={companyHistoryImg} 
                alt="Company History" 
                className="w-full h-full object-contain p-4"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-muted/30">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1 aspect-video overflow-hidden rounded-lg shadow-xl">
              <img 
                src={visionMissionImg} 
                alt="Vision and Mission" 
                className="w-full h-full object-contain p-4"
              />
            </div>
            <div className="order-1 md:order-2">
              <div className="mb-8">
                <h2 className="text-3xl font-bold mb-4">{t('about.vision')}</h2>
                <p>
                  {t('about.visionText')} We aspire to be the partner of choice for businesses 
                  seeking integrated solutions that transcend borders and industries.
                </p>
              </div>
              
              <div>
                <h2 className="text-3xl font-bold mb-4">{t('about.mission')}</h2>
                <p>
                  {t('about.missionText')} By leveraging our global presence and diverse expertise, 
                  we are committed to creating value for our clients through innovative, tailored 
                  solutions that help them achieve their business objectives.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="container text-center">
          <h2 className="text-3xl font-bold mb-8">{t('about.values')}</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
              </div>
              <h3 className="text-xl font-bold mb-3">{t('about.trust')}</h3>
              <p>
                We believe that trust is the foundation of every successful relationship. 
                Our clients trust us to deliver excellence, and we honor that trust with 
                transparency, reliability, and integrity in all our interactions.
              </p>
            </div>
            
            <div className="p-6 bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
              </div>
              <h3 className="text-xl font-bold mb-3">{t('about.global')}</h3>
              <p>
                We embrace diversity of thought, culture, and experience. Our global mindset 
                allows us to see opportunities where others see challenges, and to bring 
                perspectives from around the world to create innovative solutions.
              </p>
            </div>
            
            <div className="p-6 bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><line x1="12" y1="2" x2="12" y2="6"></line><line x1="12" y1="18" x2="12" y2="22"></line><line x1="4.93" y1="4.93" x2="7.76" y2="7.76"></line><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"></line><line x1="2" y1="12" x2="6" y2="12"></line><line x1="18" y1="12" x2="22" y2="12"></line><line x1="4.93" y1="19.07" x2="7.76" y2="16.24"></line><line x1="16.24" y1="7.76" x2="19.07" y2="4.93"></line></svg>
              </div>
              <h3 className="text-xl font-bold mb-3">{t('about.innovation')}</h3>
              <p>
                We constantly challenge ourselves to think differently, embrace new technologies, 
                and pioneer approaches that drive our clients' success. Innovation is not just what we do; 
                it's who we are at our core.
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default AboutPage;