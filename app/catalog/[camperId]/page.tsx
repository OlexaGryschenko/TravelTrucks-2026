import { notFound } from 'next/navigation';
import { BsMap } from 'react-icons/bs';
import { FaStar } from 'react-icons/fa6';
import { fetchCamperById, fetchCamperReviews } from '@/services/api';
import CamperGallery from '@/components/CamperGallery/CamperGallery';
import VehicleDetails from '@/components/camper/VehicleDetails/VehicleDetails';
import ReviewsList from '@/components/camper/ReviewsList/ReviewsList';
import BookingForm from '@/components/camper/BookingForm/BookingForm';
import css from './page.module.css';
import { formatLocation } from '@/utils/formatLocation';

interface CamperDetailsPageProps {
  params: Promise<{ camperId: string }>;
}

export default async function CamperDetailsPage({
  params,
}: CamperDetailsPageProps) {
  const { camperId } = await params;

  let camper;
  try {
    camper = await fetchCamperById(camperId);
  } catch {
    notFound();
  }

  const reviews = await fetchCamperReviews(camperId);

  return (
    <section className={css.detailsSection}>
      <div className={css.container}>
        <div className={css.topGrid}>
          <div className={css.galleryColumn}>
            <CamperGallery gallery={camper.gallery} name={camper.name} />
          </div>

          <div className={css.infoColumn}>
            <div className={css.summaryCard}>
              <h1 className={css.title}>{camper.name}</h1>

              <div className={css.meta}>
                <span className={css.rating}>
                  <FaStar size={16} color="#FFC531" aria-hidden="true" />
                  {camper.rating} ({camper.totalReviews} Reviews)
                </span>
                <span className={css.location}>
                  <BsMap size={16} aria-hidden="true" />
                  {formatLocation(camper.location)}
                </span>
              </div>

              <p className={css.price}>€{camper.price}</p>
              <p className={css.description}>{camper.description}</p>
            </div>

            <VehicleDetails camper={camper} />
          </div>
        </div>

        <section className={css.reviewsSection}>
          <h2 className={css.reviewsHeading}>Reviews</h2>

          <div className={css.bottomGrid}>
            <div className={css.reviewsColumn}>
              <ReviewsList reviews={reviews} />
            </div>

            <aside className={css.formColumn}>
              <BookingForm camperName={camper.name} />
            </aside>
          </div>
        </section>
      </div>
    </section>
  );
}