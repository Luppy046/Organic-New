
import { Fertilizer } from '../types';

export const fertilizers: Fertilizer[] = [
  {
    id: 'vermicompost',
    name: { en: 'Vermicompost', mr: 'गांडूळ खत', hi: 'केंचुआ खाद' },
    type: { en: 'Compost', mr: 'कंपोस्ट', hi: 'कम्पोस्ट' },
    npk: '1.6-2.2-1.8',
    crops: ['cabbage', 'cauliflower', 'cotton', 'onion', 'tomato'],
    buyLink: 'https://dir.indiamart.com/search.mp?ss=vermicompost',
  },
  {
    id: 'neem_cake',
    name: { en: 'Neem Cake', mr: 'निंबोळी पेंड', hi: 'नीम खली' },
    type: { en: 'Plant-based', mr: 'वनस्पती-आधारित', hi: 'पौधा-आधारित' },
    npk: '5-1-2',
    crops: ['cabbage', 'cotton', 'onion', 'chilli'],
    buyLink: 'https://dir.indiamart.com/search.mp?ss=neem+cake',
  },
  {
    id: 'farmyard_manure',
    name: { en: 'Farmyard Manure (FYM)', mr: 'शेणखत', hi: 'गोबर की खाद' },
    type: { en: 'Manure', mr: 'शेणखत', hi: 'खाद' },
    npk: '0.5-0.2-0.5',
    crops: ['cauliflower', 'beetroot', 'sugarcane', 'jowar', 'tomato'],
    buyLink: 'https://dir.indiamart.com/search.mp?ss=farmyard+manure',
  },
  {
    id: 'press_mud',
    name: { en: 'Filter Press Mud', mr: 'प्रेस मड', hi: 'फ़िल्टर प्रेस मड' },
    type: { en: 'Industrial By-product', mr: 'औद्योगिक उप-उत्पादन', hi: 'औद्योगिक उप-उत्पाद' },
    npk: '1.2-2.5-0.5',
    crops: ['sugarcane'],
    buyLink: 'https://dir.indiamart.com/search.mp?ss=press+mud+fertilizer',
  },
  {
    id: 'rhizobium',
    name: { en: 'Rhizobium Biofertilizer', mr: 'रायझोबियम जैव खत', hi: 'राइजोबियम जैव उर्वरक' },
    type: { en: 'Biofertilizer', mr: 'जैव खत', hi: 'जैव उर्वरक' },
    npk: 'N-fixing',
    crops: ['soybean', 'tur'],
    buyLink: 'https://amruthgroup.net/products/amruth-rhizo',
  },
  {
    id: 'phosphobacteria',
    name: { en: 'Phosphobacteria', mr: 'फॉस्फोबॅक्टेरिया', hi: 'फॉस्फोबैक्टीरिया' },
    type: { en: 'Biofertilizer', mr: 'जैव खत', hi: 'जैव उर्वरक' },
    npk: 'P-solubilizing',
    crops: ['beetroot', 'soybean', 'tur', 'chilli'],
    buyLink: 'https://dir.indiamart.com/search.mp?ss=phosphobacteria',
  },
   {
    id: 'azotobacter',
    name: { en: 'Azotobacter', mr: 'अझोटोबॅक्टर', hi: 'एज़ोटोबैक्टर' },
    type: { en: 'Biofertilizer', mr: 'जैव खत', hi: 'जैव उर्वरक' },
    npk: 'N-fixing',
    crops: ['jowar'],
    buyLink: 'https://dir.indiamart.com/search.mp?ss=azotobacter+biofertilizer',
  }
];
