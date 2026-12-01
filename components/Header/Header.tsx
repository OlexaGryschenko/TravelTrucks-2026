'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import css from './Header.module.css';
import Image from 'next/image';

export default function Header() {
    const pathname = usePathname();

    return (
        <header className={css.header}>
            <div className={css.container}>
                <Link href="/" className={css.logo} aria-label="TravelTrucks Home">
                    <Image
                        src="/images/logo.svg"
                        alt="TravelTrucks"
                        width={136}
                        height={16}
                        priority
                    />
                </Link>

                <nav className={css.nav} aria-label="Main navigation">
                    <Link
                        href="/"
                        className={`${css.navLink} ${pathname === '/' ? css.active : ''}`}
                    >
                        Home
                    </Link>
                    <Link
                        href="/catalog"
                        className={`${css.navLink} ${pathname === '/catalog' ? css.active : ''
                            }`}
                    >
                        Catalog
                    </Link>
                </nav>
            </div>
        </header>
    );
}