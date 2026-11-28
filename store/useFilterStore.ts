// store/useFilterStore.ts
import { create } from 'zustand';
import type {
  EngineType,
  TransmissionType,
  VehicleForm,
} from '@/types/camper';

export interface CamperFilters {
  location: string;
  form: VehicleForm | '';
  engine: EngineType | '';
  transmission: TransmissionType | '';
}

interface FilterState {
  filters: CamperFilters;
  setFilters: (newFilters: CamperFilters) => void;
  resetFilters: () => void;
}

export const initialFilters: CamperFilters = {
  location: '',
  form: '',
  engine: '',
  transmission: '',
};

export const useFilterStore = create<FilterState>((set) => ({
  filters: initialFilters,
  setFilters: (newFilters) =>
    set({
      filters: {
        ...newFilters,
        location: newFilters.location.trim(),
      },
    }),
  resetFilters: () => set({ filters: initialFilters }),
}));