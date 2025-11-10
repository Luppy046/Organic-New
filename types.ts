
export type Language = 'en' | 'mr' | 'hi';

export interface Translations {
  [key: string]: {
    [lang in Language]: string;
  };
}

export interface Crop {
  id: string;
  name: { en: string; mr: string; hi: string };
  yield_default_kg_ha: number;
  organic_premium: number; // as a decimal, e.g., 0.20 for 20%
  price_per_kg: number; // approximate
  seasons: { [key: string]: { en: string; mr: string; hi: string; multiplier: number } };
  fertilizer_primary: string[];
}

export interface Fertilizer {
  id: string;
  name: { en: string; mr: string; hi: string };
  type: { en: string; mr: string; hi: string };
  npk: string;
  crops: string[]; // crop ids
  buyLink: string;
}

export interface GalleryImage {
  id: number;
  src: string;
  caption: {
    [lang in Language]: string;
  };
  farmer: string;
  date: string;
}

export interface RolexMessage {
  id: string;
  text: string;
  sender: 'user' | 'bot';
}
