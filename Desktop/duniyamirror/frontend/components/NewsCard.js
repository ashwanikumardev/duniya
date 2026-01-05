import { formatDistanceToNow } from 'date-fns';
import styles from './NewsCard.module.css';

export default function NewsCard({ article }) {
    const timeAgo = formatDistanceToNow(new Date(article.publishedAt), { addSuffix: true });

    return (
        <article className={styles.card}>
            <div className={styles.content}>
                <h3 className={styles.headline}>{article.headline}</h3>
                <p className={styles.summary}>{article.summary}</p>

                <div className={styles.meta}>
                    <span className={styles.source}>{article.source}</span>
                    <span className={styles.dot}>•</span>
                    <span className={styles.time}>{timeAgo}</span>
                    <span className={styles.dot}>•</span>
                    <span className={styles.category}>{article.category}</span>
                </div>
            </div>

            <a
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.readMore}
            >
                Read Full Article →
            </a>
        </article>
    );
}
