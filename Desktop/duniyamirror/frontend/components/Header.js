import Link from 'next/link';
import styles from './Header.module.css';

export default function Header() {
    return (
        <header className={styles.header}>
            <div className={styles.container}>
                <Link href="/" className={styles.logo}>
                    <span className={styles.logoIcon}>🌍</span>
                    <span className={styles.logoText}>DuniyaMirror</span>
                </Link>

                <nav className={styles.nav}>
                    <Link href="/" className={styles.navLink}>Home</Link>
                    <Link href="/blog" className={styles.navLink}>Blog</Link>
                    <Link href="/category/sports" className={styles.navLink}>Sports</Link>
                    <Link href="/category/technology" className={styles.navLink}>Tech</Link>
                    <Link href="/category/business" className={styles.navLink}>Business</Link>
                </nav>
            </div>
        </header>
    );
}
