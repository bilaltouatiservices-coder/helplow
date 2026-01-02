
export enum ServiceCategory {
  DELIVERY = 'Delivery',
  PET_CARE = 'Pet Care',
  ELDERLY_ASSISTANCE = 'Elderly Help',
  CLEANING = 'Cleaning',
  TUTORING = 'Tutoring',
  REPAIRS = 'Repairs',
  FURNITURE = 'Furniture Moving',
  OTHER = 'Other Services'
}

export interface ServiceRequest {
  id: string;
  category: ServiceCategory;
  description: string;
  suggestedPrice: number;
  location: string;
  lat: number;
  lng: number;
  status: 'pending' | 'accepted' | 'completed';
  createdAt: number;
}

export interface Provider {
  id: string;
  name: string;
  rating: number;
  completedJobs: number;
  bio: string;
  categories: ServiceCategory[];
  avatar: string;
}

export interface Offer {
  id: string;
  requestId: string;
  provider: Provider;
  price: number;
  message: string;
}
