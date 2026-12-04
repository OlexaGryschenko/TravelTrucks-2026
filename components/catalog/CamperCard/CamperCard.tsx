import Image from 'next/image';
import { CamperListItem } from '@/types/camper';
import Button from '@/components/common/Button/Button';
import css from './CamperCard.module.css';
import { formatLocation } from '@/utils/formatLocation';

import { BsDiagram3, BsFuelPump, BsMap } from 'react-icons/bs';
import { FaCar, FaStar } from 'react-icons/fa6';

interface CamperCardProps {
  camper: CamperListItem;
}

export default function CamperCard({ camper }: CamperCardProps) {
  const previewImage = camper.coverImage || '/images/camp000.png';

  return (
    <article className={css.card}>
      <Image
        src={previewImage}
        alt={camper.name}
        width={219}
        height={240}
        className={css.image}
        loading="lazy"
      />

      <div className={css.content}>
        <div className={css.header}>
          <h2 className={css.title}>{camper.name}</h2>
          <p className={css.price}>€{camper.price}</p>
        </div>

        <div className={css.meta}>
          <span className={css.rating}>
            <FaStar size={16} color="#FFC531" aria-hidden="true" />
           {camper.rating} ({camper.totalReviews} Reviews)
          </span>
          <BsMap size={16} aria-hidden="true" />
          <span className={css.location}>{formatLocation(camper.location)}</span>
        </div>

        <p className={css.description}>{camper.description}</p>

        <ul className={css.badges}>
         <li className={css.badge}>
            <BsFuelPump size={20} aria-hidden="true" />
            <span>{camper.engine}</span>
          </li>
          <li className={css.badge}>
            <BsDiagram3 size={20} aria-hidden="true" />
            <span>{camper.transmission}</span>
          </li>
          <li className={css.badge}>
            <FaCar size={20} aria-hidden="true" />
            <span>{camper.form}</span>
          </li>
        </ul>

        <Button
          href={`/catalog/${camper.id}`}
          target="_blank"
          rel="noopener noreferrer"
          className={css.showMoreBtn}
        >
          Show more
        </Button>
      </div>
    </article>
  );
}