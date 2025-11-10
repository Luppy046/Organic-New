
import React from 'react';
import { useLocalization } from '../hooks/useLocalization';

const Footer: React.FC = () => {
  const { t } = useLocalization();

  const projectMetadata = {
    title: "Organic Farming: Beyond the Chemical Horizon",
    researchers: ["Chaitanya Pathak", "Lupesh Pawar", "Punit Patil", "Rudra Patil", "Souarav Pure"],
    location: "Gunjalwadi, Sangamner (Gram Panchayat event in Gunjalwadi)",
    interviewees: ["Balasaheb Raut", "Sushant Gunjal", "Babasaheb Gunjal", "Tatyaram Gunjal", "Vivek Kolhe", "Sambhaji Gunjal", "Ramdas Pawar", "Kishor Deshmukh", "Anil Jadhav", "Santosh More", "Prakash Shinde"],
  };

  return (
    <footer className="bg-green-900 text-gray-300 py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        
        <div className="lg:col-span-2">
          <h3 className="font-bold text-lg text-white mb-2">{t('footer_project_title')}</h3>
          <p className="text-green-100">{projectMetadata.title}</p>
        </div>

        <div>
          <h3 className="font-bold text-lg text-white mb-2">{t('footer_research_by')}</h3>
          <ul className="space-y-1 text-sm">
            {projectMetadata.researchers.map(name => <li key={name}>{name}</li>)}
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-lg text-white mb-2">{t('footer_field_location')}</h3>
          <p className="text-sm">{projectMetadata.location}</p>
          
          <h3 className="font-bold text-lg text-white mt-4 mb-2">{t('footer_farmers_interviewed')}</h3>
          <p className="text-sm">
            {projectMetadata.interviewees.join(', ')}
          </p>
        </div>

      </div>
      <div className="text-center mt-10 border-t border-green-700 pt-6">
        <p className="text-sm">&copy; {new Date().getFullYear()} {projectMetadata.researchers.join(', ')}. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
