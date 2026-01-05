'use client';

import { useState, useEffect } from 'react';
import styles from './BreakingNews.module.css';

export default function BreakingNews({ articles }) {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        if (!articles || articles.length === 0) return;

        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % articles.length);
        }, 5000);

        return () => clearInterval(interval);
    }, [articles]);

    if (!articles || articles.length === 0) {
        return null;
    }

    const currentArticle = articles[currentIndex];

    return (
        <div className={styles.breaking}>
            <div className={styles.container}>
                <div className={styles.badge}>
                    <span className={styles.badgeIcon}>🚨</span>
                    <span className={styles.badgeText}>BREAKING</span>
                </div>

                <div className={styles.content}>
                    <a
                        href={currentArticle.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.headline}
                    >
                        {currentArticle.headline}
                    </a>
                </div>

                {articles.length > 1 && (
                    <div className={styles.indicators}>
                        {articles.map((_, index) => (
                            <button
                                key={index}
                                className={`${styles.indicator} ${index === currentIndex ? styles.active : ''}`}
                                onClick={() => setCurrentIndex(index)}
                                aria-label={`Go to breaking news ${index + 1}`}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
