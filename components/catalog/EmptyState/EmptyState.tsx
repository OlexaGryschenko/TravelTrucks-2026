'use client';

import Image from 'next/image';
import { FiX } from 'react-icons/fi';
import { useFilterStore } from '@/store/useFilterStore';
import Button from '@/components/common/Button/Button';
import css from './EmptyState.module.css';

export default function EmptyState() {
  const resetFilters = useFilterStore((state) => state.resetFilters);

  const handleReset = () => {
    resetFilters();
    // Якщо ти використовуєш локальний draft-стан у FilterSidebar,
    // скидання стору автоматично перезапустить useInfiniteQuery з порожніми фільтрами
  };

  return (
    <div className={css.wrapper}>
      <Image
        src="/images/empty-campers.png"
        alt="No campers found"
        width={260}
        height={176}
        className={css.image}
      />
      <h2 className={css.title}>No campers found</h2>
      <p className={css.text}>
        We couldn&apos;t find any campers that match your filters.
        <br />
        Try adjusting your search or clearing some filters.
      </p>
      <div className={css.actions}>
        <Button variant="outline" onClick={handleReset} className={css.actionBtn}>
          <FiX size={18} />
          <span>Clear filters</span>
        </Button>
        <Button onClick={handleReset} className={css.actionBtn}>
          View all campers
        </Button>
      </div>
    </div>
  );
}