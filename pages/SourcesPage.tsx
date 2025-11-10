
import React from 'react';
import { useLocalization } from '../hooks/useLocalization';

const sources = [
    { 
        url: 'https://www.agrifarming.in/organic-farming-in-maharashtra-how-to-start',
        contribution: 'Provided foundational knowledge on starting organic farming in Maharashtra, including state-specific schemes and practices.'
    },
    { 
        url: 'https://nconf.dac.gov.in/StatusOrganicFarming',
        contribution: 'Offered official statistics and status reports on organic farming adoption across India, helping to contextualize our research.'
    },
    { 
        url: 'https://dir.indiamart.com/impcat/organic-fertilizers.html',
        contribution: 'Used as a primary source for identifying commercially available organic fertilizers and linking to potential vendors.'
    },
    { 
        url: 'https://www.credenceresearch.com/report/india-organic-fertilizers-market',
        contribution: 'Data on market trends, growth, and economic analysis of the organic fertilizer market in India was extracted from this report.'
    },
    { 
        url: 'https://prakati.in/list-5-types-organic-fertilizers/',
        contribution: 'Helped in categorizing and describing different types of organic fertilizers for the fertilizer guide.'
    },
    { 
        url: 'https://farmerline.co/the-impact-of-fertilizers-on-the-environment-inorganic-vs-organic/',
        contribution: 'This article was a key reference for summarizing the harmful environmental effects of inorganic fertilizers.'
    },
];

const SourcesPage: React.FC = () => {
    const { t } = useLocalization();

    return (
        <div className="py-16 bg-green-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-4xl md:text-5xl font-bold text-center mb-12 text-green-900">{t('nav_sources')}</h1>

                <div className="max-w-4xl mx-auto space-y-8">
                    {sources.map((source, index) => (
                        <div key={index} className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-600">
                            <h2 className="text-lg font-semibold text-green-800 mb-2">
                                <a href={source.url} target="_blank" rel="noopener noreferrer" className="hover:underline break-all">
                                    {source.url}
                                </a>
                            </h2>
                            <p className="text-gray-700">
                                <span className="font-medium">Contribution:</span> {source.contribution}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default SourcesPage;
