import Link from 'next/link';
import { format } from 'date-fns';
import styles from './BlogCard.module.css';

export default function BlogCard({ blog }) {
    const formattedDate = format(new Date(blog.publishedAt), 'MMM dd, yyyy');

    return (
        <Link href={`/blog/${blog.slug}`} className={styles.card}>
            <div className={styles.content}>
                <div className={styles.header}>
                    <span className={styles.keyword}>{blog.keyword}</span>
                    <span className={styles.readTime}>{blog.readTime || 5} min read</span>
                </div>

                <h2 className={styles.title}>{blog.title}</h2>

                <p className={styles.description}>{blog.metaDescription}</p>

                <div className={styles.footer}>
                    <span className={styles.date}>📅 {formattedDate}</span>
                    <span className={styles.wordCount}>📝 {blog.wordCount || 0} words</span>
                </div>

                <div className={styles.readMore}>
                    Read Article →
                </div>
            </div>
        </Link>
    );
}
