'use client';

import { useState, useEffect } from 'react';
import { fetchBlogs } from '../../lib/api';
import BlogCard from '../../components/BlogCard';
import styles from './page.module.css';

export default function BlogPage() {
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [page, setPage] = useState(1);
    const [pagination, setPagination] = useState(null);

    useEffect(() => {
        loadBlogs();
    }, [page]);

    const loadBlogs = async () => {
        try {
            setLoading(true);
            const response = await fetchBlogs(page, 12);
            setBlogs(response.data);
            setPagination(response.pagination);
            setError(null);
        } catch (err) {
            setError('Failed to load blogs. Please try again later.');
            console.error('Error loading blogs:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleNextPage = () => {
        if (pagination && page < pagination.pages) {
            setPage(page + 1);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    const handlePrevPage = () => {
        if (page > 1) {
            setPage(page - 1);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    if (loading && blogs.length === 0) {
        return (
            <div className={styles.container}>
                <div className={styles.loading}>
                    <div className={styles.spinner}></div>
                    <p>Loading blogs...</p>
                </div>
            </div>
        );
    }

    if (error && blogs.length === 0) {
        return (
            <div className={styles.container}>
                <div className={styles.error}>
                    <h2>⚠️ Error</h2>
                    <p>{error}</p>
                    <button onClick={loadBlogs} className={styles.retryButton}>
                        Try Again
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h1 className={styles.title}>📚 Blog</h1>
                <p className={styles.subtitle}>
                    SEO-optimized articles on trending topics in Education, Business, AI, Tech, and Finance
                </p>
            </div>

            {blogs.length === 0 ? (
                <div className={styles.empty}>
                    <p>No blogs available yet. Check back soon!</p>
                </div>
            ) : (
                <>
                    <div className={styles.grid}>
                        {blogs.map((blog) => (
                            <BlogCard key={blog._id} blog={blog} />
                        ))}
                    </div>

                    {pagination && pagination.pages > 1 && (
                        <div className={styles.pagination}>
                            <button
                                onClick={handlePrevPage}
                                disabled={page === 1}
                                className={styles.pageButton}
                            >
                                ← Previous
                            </button>
                            <span className={styles.pageInfo}>
                                Page {page} of {pagination.pages}
                            </span>
                            <button
                                onClick={handleNextPage}
                                disabled={page === pagination.pages}
                                className={styles.pageButton}
                            >
                                Next →
                            </button>
                        </div>
                    )}
                </>
            )}
        </div>
    );
}
