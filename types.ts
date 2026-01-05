
export enum ServiceType {
  RESIDENTIAL = 'Residential',
  COMMERCIAL = 'Commercial',
  RETAIL = 'Retail & Alterations'
}

export interface PricingItem {
  name: string;
  price: string;
  category: 'Dry Clean' | 'Laundry';
}

export interface NavLink {
  label: string;
  href: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface LocationInfo {
  name: string;
  address: string;
  phone: string;
  hours: string;
}
