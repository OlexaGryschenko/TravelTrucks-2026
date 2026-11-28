// store/useFilterStore.ts
import { create } from 'zustand';

export interface CamperFilters {
  location: string;
  form: string;
  engine: string;
  transmission: string;
}

interface FilterState {
  filters: CamperFilters;
  setFilters: (newFilters: CamperFilters) => void;
  resetFilters: () => void;
}

const initialFilters: CamperFilters = {
  location: '',
  form: '',
  engine: '',
  transmission: '',
};

export const useFilterStore = create<FilterState>((set) => ({
  filters: initialFilters,
  setFilters: (newFilters) => set({ filters: newFilters }),
  resetFilters: () => set({ filters: initialFilters }),
}));