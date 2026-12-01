'use client';

import { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { FreeMode, Navigation, Thumbs } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';
import { GalleryItem } from '@/types/camper';

import Image from 'next/image'

import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';
import css from './CamperGallery.module.css';

interface CamperGalleryProps {
  gallery: GalleryItem[];
  name: string;
}




export default function CamperGallery({ gallery, name }: CamperGalleryProps) {
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(null);

  const sortedGallery = [...gallery].sort((a, b) => a.order - b.order);

  if (sortedGallery.length === 0) {
    return null;
  }

  return (
    <div className={css.galleryWrapper}>
      <Swiper
        loop={sortedGallery.length > 1}
        spaceBetween={10}
        navigation={true}
        thumbs={{
          swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null,
        }}
        modules={[FreeMode, Navigation, Thumbs]}
        className={css.mainSwiper}
      >
        {sortedGallery.map((item, idx) => (
          <SwiperSlide key={item.id || idx}>
            <div className={css.mainImageWrapper}>
              <Image
                src={item.original}
                alt={`${name} — photo ${idx + 1}`}
                fill
                sizes="(max-width: 1440px) 100vw, 638px"
                loading={idx === 0 ? 'eager' : 'lazy'}
                priority={idx === 0}
                className={css.mainImage}
              />
            </div>
          </SwiperSlide>
        ))}

      </Swiper>

      {sortedGallery.length > 1 && (
        <Swiper
          onSwiper={setThumbsSwiper}
          loop={sortedGallery.length > 4}
          spaceBetween={31}
          slidesPerView={4}
          freeMode={true}
          watchSlidesProgress={true}
          modules={[FreeMode, Navigation, Thumbs]}
          className={css.thumbsSwiper}
        >
          {sortedGallery.map((item, idx) => (
            <SwiperSlide key={item.id || idx} className={css.thumbSlide}>
              <div className={css.thumbImageWrapper}>
              <Image
                src={item.thumb}
                alt={`${name} — thumbnail ${idx + 1}`}
                fill
                sizes="144px"
                className={css.thumbImage}
              />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      )}
    </div>
  );
}