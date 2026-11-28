'use client';

import { useInfiniteQuery } from '@tanstack/react-query';
import { useFilterStore } from '@/store/useFilterStore';
import { fetchCampers } from '@/services/api';
import CamperCard from '../CamperCard/CamperCard';
import css from './CamperList.module.css';
import axios from 'axios';
import { Camper, CampersResponse, ReviewItem } from '@/types/camper';
import { CamperFilters } from '@/store/useFilterStore';


export default function CamperList() {
  const filters = useFilterStore((state) => state.filters);



const api = axios.create({
  baseURL:
    process.env.NEXT_PUBLIC_API_URL ||
    'https://66b1f8e71ca8ad33d4f5f63e.mockapi.io',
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
    },
  });

  if (isLoading) return <p>Loading campers...</p>;
  if (isError) return <p>Failed to load campers.</p>;

  const campers = data?.pages.flatMap((page) => page.items) ?? [];

  if (campers.length === 0) {
    return <p>No campers found matching your filters.</p>;
  }

  return (
    <div className={css.wrapper}>
      <ul className={css.list}>
        {campers.map((camper) => (
          <li key={camper.id}>
            <CamperCard camper={camper} />
          </li>
        ))}
      </ul>

      {hasNextPage && (
        <button
          type="button"
          className={css.loadMoreBtn}
          onClick={() => fetchNextPage()}
          disabled={isFetchingNextPage}
        >
          {isFetchingNextPage ? 'Loading...' : 'Load more'}
        </button>
      )}
    </div>
  );
}