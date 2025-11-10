
import { Crop } from '../types';

export const crops: Crop[] = [
  {
    id: 'cabbage',
    name: { en: 'Cabbage', mr: 'कोबी', hi: 'पत्ता गोभी' },
    yield_default_kg_ha: 25000,
    organic_premium: 0.25,
    price_per_kg: 15,
    seasons: {
      rabi: { en: 'Rabi', mr: 'रब्बी', hi: 'रबी', multiplier: 1.0 },
      kharif: { en: 'Kharif', mr: 'खरीप', hi: 'खरीफ', multiplier: 0.9 },
    },
    fertilizer_primary: ['vermicompost', 'neem_cake'],
  },
  {
    id: 'cauliflower',
    name: { en: 'Cauliflower', mr: 'फुलकोबी', hi: 'फूलगोभी' },
    yield_default_kg_ha: 20000,
    organic_premium: 0.28,
    price_per_kg: 20,
    seasons: {
      rabi: { en: 'Rabi', mr: 'रब्बी', hi: 'रबी', multiplier: 1.0 },
    },
    fertilizer_primary: ['vermicompost', 'farmyard_manure'],
  },
  {
    id: 'beetroot',
    name: { en: 'Beetroot', mr: 'बीट', hi: 'चुकंदर' },
    yield_default_kg_ha: 18000,
    organic_premium: 0.30,
    price_per_kg: 25,
    seasons: {
      rabi: { en: 'Rabi', mr: 'रब्बी', hi: 'रबी', multiplier: 1.0 },
      kharif: { en: 'Kharif', mr: 'खरीप', hi: 'खरीफ', multiplier: 0.8 },
    },
    fertilizer_primary: ['farmyard_manure', 'phosphobacteria'],
  },
  {
    id: 'cotton',
    name: { en: 'Cotton', mr: 'कापूस', hi: 'कपास' },
    yield_default_kg_ha: 500, // Lint yield
    organic_premium: 0.20,
    price_per_kg: 70,
    seasons: {
      kharif: { en: 'Kharif', mr: 'खरीप', hi: 'खरीफ', multiplier: 1.0 },
    },
    fertilizer_primary: ['neem_cake', 'vermicompost'],
  },
  {
    id: 'sugarcane',
    name: { en: 'Sugarcane', mr: 'ऊस', hi: 'गन्ना' },
    yield_default_kg_ha: 80000,
    organic_premium: 0.15,
    price_per_kg: 3,
    seasons: {
      annual: { en: 'Annual', mr: 'वार्षिक', hi: 'वार्षिक', multiplier: 1.0 },
      ratoon: { en: 'Ratoon', mr: 'खोडवा', hi: 'रतून', multiplier: 0.85 },
    },
    fertilizer_primary: ['press_mud', 'farmyard_manure'],
  },
  {
    id: 'soybean',
    name: { en: 'Soybean', mr: 'सोयाबीन', hi: 'सोयाबीन' },
    yield_default_kg_ha: 2000,
    organic_premium: 0.18,
    price_per_kg: 45,
    seasons: {
      kharif: { en: 'Kharif', mr: 'खरीप', hi: 'खरीफ', multiplier: 1.0 },
    },
    fertilizer_primary: ['rhizobium', 'phosphobacteria'],
  },
  {
    id: 'jowar',
    name: { en: 'Jowar (Sorghum)', mr: 'ज्वारी', hi: 'ज्वार' },
    yield_default_kg_ha: 1500,
    organic_premium: 0.15,
    price_per_kg: 30,
    seasons: {
      kharif: { en: 'Kharif', mr: 'खरीप', hi: 'खरीफ', multiplier: 1.0 },
      rabi: { en: 'Rabi', mr: 'रब्बी', hi: 'रबी', multiplier: 0.9 },
    },
    fertilizer_primary: ['farmyard_manure', 'azotobacter'],
  },
  {
    id: 'tur',
    name: { en: 'Tur (Pigeon Pea)', mr: 'तूर', hi: 'अरहर' },
    yield_default_kg_ha: 900,
    organic_premium: 0.22,
    price_per_kg: 120,
    seasons: {
      kharif: { en: 'Kharif', mr: 'खरीप', hi: 'खरीफ', multiplier: 1.0 },
    },
    fertilizer_primary: ['rhizobium', 'phosphobacteria'],
  },
  {
    id: 'onion',
    name: { en: 'Onion', mr: 'कांदा', hi: 'प्याज' },
    yield_default_kg_ha: 20000,
    organic_premium: 0.20,
    price_per_kg: 25,
    seasons: {
      kharif: { en: 'Kharif', mr: 'खरीप', hi: 'खरीफ', multiplier: 0.9 },
      rabi: { en: 'Rabi', mr: 'रब्बी', hi: 'रबी', multiplier: 1.0 },
    },
    fertilizer_primary: ['vermicompost', 'neem_cake'],
  },
  {
    id: 'tomato',
    name: { en: 'Tomato', mr: 'टोमॅटो', hi: 'टमाटर' },
    yield_default_kg_ha: 30000,
    organic_premium: 0.30,
    price_per_kg: 30,
    seasons: {
      kharif: { en: 'Kharif', mr: 'खरीप', hi: 'खरीफ', multiplier: 0.9 },
      rabi: { en: 'Rabi', mr: 'रब्बी', hi: 'रबी', multiplier: 1.0 },
    },
    fertilizer_primary: ['farmyard_manure', 'vermicompost'],
  },
  {
    id: 'chilli',
    name: { en: 'Chilli', mr: 'मिरची', hi: 'मिर्च' },
    yield_default_kg_ha: 2500, // Dry chilli
    organic_premium: 0.25,
    price_per_kg: 150,
    seasons: {
      kharif: { en: 'Kharif', mr: 'खरीप', hi: 'खरीफ', multiplier: 1.0 },
      rabi: { en: 'Rabi', mr: 'रब्बी', hi: 'रबी', multiplier: 0.9 },
    },
    fertilizer_primary: ['neem_cake', 'phosphobacteria'],
  },
];
