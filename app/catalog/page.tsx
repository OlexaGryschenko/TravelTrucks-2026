// /catalog (каталог із фільтрами)

import type { Metadata } from 'next';
import FilterSidebar from '@/components/catalog/FilterSidebar/FilterSidebar';
import CamperList from '@/components/catalog/CamperList/CamperList';
import css from './page.module.css';

export const metadata: Metadata = {
  title: 'Catalog | TravelTrucks',
  description: 'Explore and filter available campers for your trip.',
};

export default function CatalogPage() {
  return (
    <section className={css.catalogSection}>
      <div className={css.container}>
        <aside className={css.sidebar}>
          <FilterSidebar />
        </aside>
        <div className={css.content}>
          <CamperList />
        </div>
      </div>
    </section>
  );
}