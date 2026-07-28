export type ColorVariant = {
  id: string;
  name: string;
  hex: string;
  accentGlow: string;
  badge: string;
  image: string;
};

export type StorageOption = {
  capacity: string;
  priceTHB: number;
  originalPriceTHB?: number;
  perks: string[];
};

export type FeatureHighlight = {
  id: string;
  title: string;
  iconName: string;
  subtitle: string;
  description: string;
  bullets: string[];
  gradient: string;
};

export type UseCase = {
  id: string;
  role: string;
  headline: string;
  targetAudience: string;
  description: string;
  keyFeatures: string[];
  image: string;
  interactiveType: 'generative-edit' | 'note-assist' | 'power-gaming';
};

export type StoreLocation = {
  id: string;
  name: string;
  city: string;
  address: string;
  phone: string;
  hours: string;
  status: 'Open Now' | 'Closing Soon';
};

export type TradeInDevice = {
  brand: string;
  model: string;
  maxDiscountTHB: number;
};
