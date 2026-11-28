import axios from 'axios';
import { Camper, CampersResponse, FiltersResponse, ReviewItem } from '../types/camper';
import { CamperFilters } from '../store/useFilterStore';

const api = axios.create({
  baseURL:
    process.env.NEXT_PUBLIC_API_URL ||
    'https://campers-api.goit.study',
});

export interface FetchCampersParams extends CamperFilters {
  page: number;
  perPage: number;
}

export async function fetchCampers(
  params: FetchCampersParams
): Promise<CampersResponse> {
  const cleanParams: Record<string, string | number> = {
    page: params.page,
    perPage: params.perPage,
  };

  if (params.location.trim()) cleanParams.location = params.location.trim();
  if (params.form) cleanParams.form = params.form;
  if (params.engine) cleanParams.engine = params.engine;
  if (params.transmission) cleanParams.transmission = params.transmission;

  try {
    const { data } = await api.get<CampersResponse>('/campers', {
      params: cleanParams,
    });
    return data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 404) {
      return {
        page: 1,
        perPage: params.perPage,
        total: 0,
        totalPages: 0,
        campers: [],
      };
    }
    throw error;
  }
}

export async function fetchCamperById(id: string): Promise<Camper> {
  const { data } = await api.get<Camper>(`/campers/${id}`);
  return data;
}

export async function fetchCamperReviews(id: string): Promise<ReviewItem[]> {
  try {
    const { data } = await api.get<ReviewItem[]>(`/campers/${id}/reviews`);
    return data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 404) {
      return [];
    }
    throw error;
  }
}

export interface BookingPayload {
  name: string;
  email: string;
}

export async function createBookingRequest(
  camperId: string,
  payload: BookingPayload
): Promise<void> {
  await api.post(`/campers/${camperId}/booking-requests`, payload);
}

export async function fetchCamperFilters(): Promise<FiltersResponse> {
  const { data } = await api.get<FiltersResponse>('/campers/filters');
  return data;
}