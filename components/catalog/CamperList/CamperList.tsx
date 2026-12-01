'use client';

import { useInfiniteQuery } from '@tanstack/react-query';
import { useFilterStore } from '@/store/useFilterStore';
import { fetchCampers } from '@/services/api';
import CamperCard from '../CamperCard/CamperCard';
import Button from '@/components/common/Button/Button';
import css from './CamperList.module.css';
import EmptyState from '../EmptyState/EmptyState';

const PER_PAGE = 4;

export default function CamperList() {
  const filters = useFilterStore((state) => state.filters);

  const {
    data,
    isLoading,
    isError,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: ['campers', filters],
    queryFn: ({ pageParam }) =>
      fetchCampers({
        ...filters,
        page: pageParam,
        perPage: PER_PAGE,
      }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) =>
      lastPage.page < lastPage.totalPages ? lastPage.page + 1 : undefined,
  });

  const campers = data?.pages.flatMap((page) => page.campers) ?? [];

  if (isLoading) return <p>Loading campers...</p>;
  if (isError) return <p>Failed to load campers.</p>;
  if (campers.length === 0) {
    return <EmptyState />;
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
        <Button
          variant="outline"
          className={css.loadMoreBtn}
          onClick={() => fetchNextPage()}
          disabled={isFetchingNextPage}
        >
          {isFetchingNextPage ? 'Loading...' : 'Load more'}
        </Button>
      )}
    </div>
  );
}