import Image from 'next/image';
import Button from '@/components/common/Button/Button';
import css from './Hero.module.css';

export default function Hero() {
  return (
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
        <h1 className={css.title}>Campers of your dreams</h1>
        <p className={css.subtitle}>
          You can find everything you want in our catalog
        </p>
        <Button href="/catalog" className={css.ctaButton}>
          View Now
        </Button>
      </div>
    </section>
  );
}