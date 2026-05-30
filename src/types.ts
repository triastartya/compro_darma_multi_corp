export interface Statistic {
  id: string;
  value: string;
  label: string;
}

export interface Value {
  title: string;
  description: string;
}

export interface Company {
  name: string;
  shortName: string;
  tagline: string;
  whatsapp: string;
  whatsappFormatted: string;
  email: string;
  address: string;
  googleMapsUrl: string;
  establishedYear: number;
  statistics: Statistic[];
  values: Value[];
}

export interface Service {
  id: string;
  title: string;
  icon: string;
  description: string;
  features: string[];
  badge: string;
}

export interface Portfolio {
  id: string;
  name: string;
  description: string;
  kategori: 'Enterprise System' | 'Healthcare System' | 'Commerce System' | 'Operational System';
  fitur_utama: string[];
  teknologi: string[];
  thumbnail: string;
}
