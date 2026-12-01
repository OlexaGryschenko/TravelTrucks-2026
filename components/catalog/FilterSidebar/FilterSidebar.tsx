'use client';

import { useState, type SubmitEvent } from 'react';
import {
  initialFilters as emptyFilters,
  useFilterStore,
  type CamperFilters,
} from '@/store/useFilterStore';
import type {
  EngineType,
  TransmissionType,
  VehicleForm,
} from '@/types/camper';
import Button from '@/components/common/Button/Button';
import css from './FilterSidebar.module.css';

import { BsMap } from 'react-icons/bs';
// import { FaCar, FaStar } from 'react-icons/fa6';

const VEHICLE_FORMS: { value: VehicleForm; label: string }[] = [
  { value: 'alcove', label: 'Alcove' },
  { value: 'panel_van', label: 'Panel Van' },
  { value: 'integrated', label: 'Integrated' },
  { value: 'semi_integrated', label: 'Semi Integrated' },
];

const TRANSMISSIONS: { value: TransmissionType; label: string }[] = [
  { value: 'automatic', label: 'Automatic' },
  { value: 'manual', label: 'Manual' },
];

const ENGINES: { value: EngineType; label: string }[] = [
  { value: 'diesel', label: 'Diesel' },
  { value: 'petrol', label: 'Petrol' },
  { value: 'hybrid', label: 'Hybrid' },
  { value: 'electric', label: 'Electric' },
];

interface FilterFormProps {
  initialFilters: CamperFilters;
  onApply: (newFilters: CamperFilters) => void;
  onReset: () => void;
}

function FilterForm({ initialFilters, onApply, onReset }: FilterFormProps) {
  const [draft, setDraft] = useState<CamperFilters>(initialFilters);

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    onApply(draft);
  };

  const handleReset = () => {
    setDraft(emptyFilters);
    onReset();
  };

  return (
    <form className={css.form} onSubmit={handleSubmit}>
      <div className={css.locationGroup}>
        <label htmlFor="location-input" className={css.locationLabel}>
          Location
        </label>
        <div className={css.inputWrapper}>
          <BsMap size={20} className={css.mapIcon} />
          <input
            id="location-input"
            type="text"
            className={css.input}
            placeholder="Kyiv"
            value={draft.location}
            onChange={(e) =>
              setDraft((prev) => ({ ...prev, location: e.target.value }))
            }
          />
        </div>
      </div>

      <h2 className={css.filtersHeading}>Filters</h2>

      <fieldset className={css.group}>
        <legend className={css.groupTitle}>Camper form</legend>
        {VEHICLE_FORMS.map((item) => (
          <label key={item.value} className={css.radioLabel}>
            <input
              type="radio"
              name="form"
              className={css.radioInput}
              value={item.value}
              checked={draft.form === item.value}
              onChange={() =>
                setDraft((prev) => ({ ...prev, form: item.value }))
              }
            />
            {item.label}
          </label>
        ))}
      </fieldset>

      <fieldset className={css.group}>
        <legend className={css.groupTitle}>Engine</legend>
        {ENGINES.map((item) => (
          <label key={item.value} className={css.radioLabel}>
            <input
              type="radio"
              name="engine"
              className={css.radioInput}
              value={item.value}
              checked={draft.engine === item.value}
              onChange={() =>
                setDraft((prev) => ({ ...prev, engine: item.value }))
              }
            />
            {item.label}
          </label>
        ))}
      </fieldset>

      <fieldset className={css.group}>
        <legend className={css.groupTitle}>Transmission</legend>
        {TRANSMISSIONS.map((item) => (
          <label key={item.value} className={css.radioLabel}>
            <input
              type="radio"
              name="transmission"
              className={css.radioInput}
              value={item.value}
              checked={draft.transmission === item.value}
              onChange={() =>
                setDraft((prev) => ({ ...prev, transmission: item.value }))
              }
            />
            {item.label}
          </label>
        ))}
      </fieldset>

      <div className={css.actions}>
        <Button type="submit" className={css.searchBtn}>
          Search
        </Button>
        <Button
          type="button"
          variant="outline"
          className={css.clearBtn}
          onClick={handleReset}
        >
          ✕ Clear filters
        </Button>
      </div>
    </form>
  );
}

export default function FilterSidebar() {
  const filters = useFilterStore((state) => state.filters);
  const setFilters = useFilterStore((state) => state.setFilters);
  const resetFilters = useFilterStore((state) => state.resetFilters);

  return (
    <FilterForm
      key={JSON.stringify(filters)}
      initialFilters={filters}
      onApply={setFilters}
      onReset={resetFilters}
    />
  );
}