export interface GalleryItem {
  id: string;
  camperId: string;
  thumb: string;
  original: string;
  order: number;
}

export interface ReviewItem {
  id: string;
  camperId: string;
  reviewer_name: string;
  reviewer_rating: number;
  comment: string;
  createdAt?: string;
}

// Елемент списку з GET /campers
export interface CamperListItem {
  id: string;
  name: string;
  price: number;
  rating: number;
  location: string;
  form: string;
  length: string;
  width: string;
  height: string;
  tank: string;
  consumption: string;
  transmission: string;
  engine: string;
  amenities: string[];
  coverImage: string;
  totalReviews: number;
}

// Повний об'єкт з GET /campers/{camperId}
export interface Camper extends Omit<CamperListItem, 'coverImage'> {
  description: string;
  gallery: GalleryItem[];
  createdAt?: string;
  updatedAt?: string;
}

export interface CampersResponse {
  page: number;
  perPage: number;
  total: number;
  totalPages: number;
  campers: CamperListItem[];
}

export interface FiltersResponse {
  forms: string[];
  transmissions: string[];
  engines: string[];
}