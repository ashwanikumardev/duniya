'use client';

import { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import BreakingNews from '../components/BreakingNews';
import CategoryTabs from '../components/CategoryTabs';
import NewsCard from '../components/NewsCard';
import { fetchArticles, fetchBreakingNews, fetchArticlesByCategory } from '../lib/api';
import styles from './page.module.css';

export default function Home() {
    const [breakingArticles, setBreakingArticles] = useState([]);
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [activeCategory, setActiveCategory] = useState('all');
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);

    useEffect(() => {
        loadBreakingNews();
        loadArticles();
    }, []);

    useEffect(() => {
        loadArticles();
    }, [activeCategory, page]);

    const loadBreakingNews = async () => {
        try {
            const response = await fetchBreakingNews();
            if (response.success) {
                setBreakingArticles(response.data);
            }
        } catch (err) {
            console.error('Error loading breaking news:', err);
        }
    };

    const loadArticles = async () => {
        try {
            setLoading(true);
            setError(null);

            let response;
            if (activeCategory === 'all') {
                response = await fetchArticles(page, 20);
            } else {
                response = await fetchArticlesByCategory(activeCategory, page, 20);
            }

            if (response.success) {
                if (page === 1) {
                    setArticles(response.data);
                } else {
                    setArticles(prev => [...prev, ...response.data]);
                }
                setHasMore(response.pagination.page < response.pagination.pages);
            }
        } catch (err) {
            console.error('Error loading articles:', err);
            setError('Failed to load news. Please try again later.');
        } finally {
            setLoading(false);
        }
    };

    const handleCategoryChange = (category) => {
        setActiveCategory(category);
        setPage(1);
        setArticles([]);
    };

    const loadMore = () => {
        if (!loading && hasMore) {
            setPage(prev => prev + 1);
        }
    };

    return (
        <>
            <Header />

            <main className={styles.main}>
                <div className={styles.container}>
                    {/* Hero Section */}
                    <section className={styles.hero}>
                        <h1 className={styles.heroTitle}>
                            <span className={styles.gradient}>DuniyaMirror</span>
                        </h1>
                        <p className={styles.heroSubtitle}>
                            Your Daily News Digest in 60 Words or Less
                        </p>
                        <p className={styles.heroDescription}>
                            AI-powered summaries • Copyright-safe • Fast & Factual
                        </p>
                    </section>

                    {/* Breaking News */}
                    {breakingArticles.length > 0 && (
                        <BreakingNews articles={breakingArticles} />
                    )}

                    {/* Category Tabs */}
                    <CategoryTabs
                        activeCategory={activeCategory}
                        onCategoryChange={handleCategoryChange}
                    />

                    {/* Articles Grid */}
                    {error && (
                        <div className={styles.error}>
                            <p>{error}</p>
                        </div>
                    )}

                    {loading && page === 1 ? (
                        <div className={styles.loading}>
                            <div className={styles.spinner}></div>
                            <p>Loading news...</p>
                        </div>
                    ) : articles.length === 0 ? (
                        <div className={styles.empty}>
                            <p>No articles found for this category yet.</p>
                            <p className={styles.emptyHint}>Check back soon for updates!</p>
                        </div>
                    ) : (
                        <>
                            <div className={styles.grid}>
                                {articles.map((article, index) => (
                                    <div
                                        key={article._id || index}
                                        className={styles.gridItem}
                                        style={{ animationDelay: `${(index % 20) * 0.05}s` }}
                                    >
                                        <NewsCard article={article} />
                                    </div>
                                ))}
                            </div>

                            {/* Load More Button */}
                            {hasMore && (
                                <div className={styles.loadMoreContainer}>
                                    <button
                                        className={styles.loadMore}
                                        onClick={loadMore}
                                        disabled={loading}
                                    >
                                        {loading ? (
                                            <>
                                                <div className={styles.spinner}></div>
                                                Loading...
                                            </>
                                        ) : (
                                            'Load More News'
                                        )}
                                    </button>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </main>

            <Footer />
        </>
    );
}
