'use client';

import { useState } from 'react';
import Image from 'next/image';
import Button from '@/components/common/Button/Button';
import CamperQuizModal from '@/components/quiz/CamperQuizModal/CamperQuizModal';
import css from './Hero.module.css';

export default function Hero() {
  const [isQuizOpen, setIsQuizOpen] = useState(false);

  return (
    <>
      <section className={css.hero}>
        <Image
          src="/images/hero-bg.jpg"
          alt="Camper van parked near a lake at sunset"
          fill
          priority
          sizes="100vw"
          quality={75}
          className={css.bgImage}
        />
        <div className={css.overlay} aria-hidden="true" />
        <div className={css.container}>
          <div className={css.heroContent}>
            <h1 className={css.title}>Campers of your dreams</h1>
            <p className={css.subtitle}>
              You can find everything you want in our catalog
            </p>
            <Button href="/catalog" className={css.ctaButton}>
              View Now
            </Button>
          </div>

          <aside className={css.quizCard} aria-label="Підбір кемпера">
            <div className={css.quizImageWrapper}>
              <Image
                src="/images/quiz.jpg"
                alt="Підбір ідеального кемпера для подорожі"
                fill
                sizes="(max-width: 960px) 100vw, 298px"
                className={css.quizImage}
              />
            </div>
            <h2 className={css.quizTitle}>Вибери камперз саме для тебе!</h2>
            <Button
              type="button"
              variant="primary"
              className={css.quizButton}
              onClick={() => setIsQuizOpen(true)}
            >
              Старт
            </Button>
          </aside>
        </div>
      </section>

      <CamperQuizModal
        isOpen={isQuizOpen}
        onClose={() => setIsQuizOpen(false)}
      />
    </>
  );
}