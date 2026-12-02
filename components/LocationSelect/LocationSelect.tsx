'use client';

import { useState, useRef, useEffect, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { BsMap } from 'react-icons/bs';
import css from './LocationSelect.module.css';
import { fetchUniqueLocations } from '@/services/api';


interface LocationSelectProps {
  value: string; // Сире значення з API для фільтрації: "Ukraine, Kyiv"
  onChange: (value: string) => void;
}

// Перетворює "Ukraine, Kyiv" -> "Kyiv, Ukraine" для відображення
const formatLocation = (rawLocation: string): string => {
  const parts = rawLocation
    .split(',')
    .map((part) => part.trim())
    .filter(Boolean);

  if (parts.length === 2) {
    return `${parts[1]}, ${parts[0]}`;
  }
  return rawLocation;
};


 

export default function LocationSelect({ value, onChange }: LocationSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  // Відображуваний текст в інпуті синхронізується з форматованим value
  const [inputText, setInputText] = useState(() =>
    value ? formatLocation(value) : ''
  );
  const containerRef = useRef<HTMLDivElement>(null);

  
  const { data: locations = [], isLoading, isError } = useQuery({
    queryKey: ['camper-locations'],
    queryFn: fetchUniqueLocations,
    staleTime: 1000 * 60 * 30,
  });

  // Шукаємо збіги як за "Kyiv, Ukraine", так і за "Ukraine, Kyiv"
  const filteredLocations = useMemo(() => {
    const query = inputText.trim().toLowerCase();
    if (!query) return locations;

    return locations.filter((rawLoc) => {
      const formatted = formatLocation(rawLoc).toLowerCase();
      return (
        formatted.includes(query) || rawLoc.toLowerCase().includes(query)
      );
    });
  }, [locations, inputText]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (rawLocation: string) => {
    setInputText(formatLocation(rawLocation));
    onChange(rawLocation); // У стор і запит летить точний рядок з БД ("Ukraine, Kyiv")
    setIsOpen(false);
  };

  return (
    <div ref={containerRef} className={css.locationGroup}>
      <label htmlFor="location-input" className={css.locationLabel}>
        Location
      </label>

      <div className={css.inputWrapper}>
        <BsMap size={20} className={css.mapIcon} />
        <input
          id="location-input"
          type="text"
          className={css.input}
          value={inputText}
          placeholder="City"
          autoComplete="off"
          onFocus={() => setIsOpen(true)}
          onClick={() => setIsOpen(true)}
          onChange={(e) => {
            const nextText = e.target.value;
            setInputText(nextText);
            // Якщо користувач стер текст вручну — скидаємо фільтр локації
            if (!nextText.trim()) {
              onChange('');
            }
            setIsOpen(true);
          }}
        />
      </div>

      {isOpen && (
        <ul role="listbox" className={css.dropdown}>
          {isLoading && <li className={css.statusItem}>Loading cities...</li>}
          {isError && (
            <li className={css.statusItem}>Failed to load locations</li>
          )}
          {!isLoading && !isError && filteredLocations.length === 0 && (
            <li className={css.statusItem}>No matching cities</li>
          )}

          {!isLoading &&
            !isError &&
            filteredLocations.map((rawLoc) => {
              const label = formatLocation(rawLoc);
              return (
                <li
                  key={rawLoc}
                  role="option"
                  aria-selected={value === rawLoc}
                  className={`${css.option} ${value === rawLoc ? css.optionActive : ''}`}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    handleSelect(rawLoc);
                  }}
                >
                  {label}
                </li>
              );
            })}
        </ul>
      )}
    </div>
  );
}