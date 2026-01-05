import styles from './Footer.module.css';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.content}>
                    <div className={styles.brand}>
                        <h3 className={styles.brandName}>🌍 DuniyaMirror</h3>
                        <p className={styles.tagline}>Your Daily News Digest in 60 Words</p>
                    </div>

                    <div className={styles.links}>
                        <div className={styles.section}>
                            <h4 className={styles.sectionTitle}>Categories</h4>
                            <ul className={styles.list}>
                                <li><a href="/category/sports">Sports</a></li>
                                <li><a href="/category/technology">Technology</a></li>
                                <li><a href="/category/business">Business</a></li>
                                <li><a href="/category/science">Science</a></li>
                            </ul>
                        </div>

                        <div className={styles.section}>
                            <h4 className={styles.sectionTitle}>About</h4>
                            <ul className={styles.list}>
                                <li><a href="/">Home</a></li>
                                <li><a href="#about">About Us</a></li>
                                <li><a href="#privacy">Privacy Policy</a></li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div className={styles.bottom}>
                    <p className={styles.copyright}>
                        © {currentYear} DuniyaMirror. All summaries are AI-generated and copyright-safe.
                    </p>
                    <p className={styles.attribution}>
                        Powered by GNews API & OpenRouter AI
                    </p>
                </div>
            </div>
        </footer>
    );
}
