import React from 'react';
import { NavLink } from 'react-router-dom';
import { useLocalization } from '../hooks/useLocalization';

// Fix: Replaced JSX.Element with React.ReactNode to resolve namespace error.
const StatCard: React.FC<{ value: string; label: string; icon: React.ReactNode }> = ({ value, label, icon }) => (
    <div className="bg-white/80 backdrop-blur-sm p-6 rounded-lg shadow-lg text-center transform hover:scale-105 transition-transform duration-300">
        <div className="text-5xl text-green-700 mb-2">{icon}</div>
        <div className="text-4xl font-bold text-green-900">{value}</div>
        <div className="text-lg text-green-800">{label}</div>
    </div>
);


const HomePage: React.FC = () => {
  const { t } = useLocalization();

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-cover bg-center h-[60vh] md:h-[80vh] flex items-center justify-center text-white" style={{ backgroundImage: "url('https://picsum.photos/seed/farm/1600/900')" }}>
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 text-center p-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight" style={{textShadow: '2px 2px 8px rgba(0,0,0,0.7)'}}>{t('hero_title')}</h1>
          <p className="text-lg md:text-2xl font-light" style={{textShadow: '1px 1px 4px rgba(0,0,0,0.7)'}}>{t('hero_subtitle')}</p>
        </div>
      </section>

      {/* Quick Stats Section */}
      <section className="py-20 bg-[#FDFBF5]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-green-900">{t('quick_stats_title')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <StatCard 
              value="10+" 
              label={t('stat_farmers_interviewed')} 
              icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a3.002 3.002 0 013.42-2.143 3 3 0 013.42 2.143m-6.84 0M12 15c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4z" /></svg>}
            />
            <StatCard 
              value="10+" 
              label={t('stat_crops_modeled')} 
              icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2h10a2 2 0 002-2v-1a2 2 0 012-2h1.945M7.832 15.842A9.01 9.01 0 0012 18c2.21 0 4.208-.803 5.668-2.158M5 5h14v2H5V5z" /></svg>}
            />
            <StatCard 
              value="1" 
              label={t('stat_awareness_programs')} 
              icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M12 14l9-5-9-5-9 5 9 5z" /><path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222 4 2.222V20" /></svg>}
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-green-50">
          <div className="container mx-auto px-4 text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-green-900">Explore Our Project</h2>
              <p className="max-w-3xl mx-auto text-lg text-gray-600 mb-12">Dive deeper into our research, tools, and findings. Each section provides valuable insights for farmers, researchers, and policymakers.</p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <NavLink to="/research" className="cta-link group">
                      <h3 className="text-xl font-bold mb-2">Our Research</h3>
                      <p>Discover our key findings and methodologies.</p>
                  </NavLink>
                  <NavLink to="/calculator" className="cta-link group">
                      <h3 className="text-xl font-bold mb-2">{t('nav_calculator')}</h3>
                      <p>Estimate your potential revenue from organic farming.</p>
                  </NavLink>
                  <NavLink to="/fertilizers" className="cta-link group">
                      <h3 className="text-xl font-bold mb-2">{t('nav_fertilizers')}</h3>
                      <p>Find the right organic fertilizer for your crops.</p>
                  </NavLink>
                  <NavLink to="/ask-rolex" className="cta-link group bg-yellow-400 text-green-900 hover:bg-yellow-500">
                      <h3 className="text-xl font-bold mb-2">{t('nav_ask_rolex')}</h3>
                      <p>Get instant answers from our AI assistant.</p>
                  </NavLink>
              </div>
          </div>
      </section>
      <style>{`
          .cta-link {
              display: block;
              padding: 2rem;
              background-color: white;
              border-radius: 0.5rem;
              box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
              transition: all 0.3s ease-in-out;
              border-left: 5px solid transparent;
          }
          .cta-link:hover {
              transform: translateY(-5px);
              box-shadow: 0 10px 15px rgba(0, 0, 0, 0.1);
              border-left-color: #166534; /* dark green */
          }
          .cta-link h3 {
              color: #14532d;
              transition: color 0.3s;
          }
          .cta-link p {
            color: #16a34a;
          }
           .cta-link:hover h3 {
              color: #16a34a; /* green */
          }
          .cta-link:hover p {
            color: #14532d;
          }
      `}</style>
    </div>
  );
};

export default HomePage;