'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import CategoryTabs from '../../../components/CategoryTabs';
import NewsCard from '../../../components/NewsCard';
import { fetchArticlesByCategory } from '../../../lib/api';
import styles from './page.module.css';

const categoryInfo = {
    sports: { title: 'Sports News', icon: '⚽', description: 'Latest updates from the world of sports' },
    technology: { title: 'Technology News', icon: '💻', description: 'Breaking tech news and innovations' },
    business: { title: 'Business News', icon: '💼', description: 'Market updates and business insights' },
    science: { title: 'Science News', icon: '🔬', description: 'Scientific discoveries and research' },
    entertainment: { title: 'Entertainment News', icon: '🎬', description: 'Latest from movies, music, and more' },
    health: { title: 'Health News', icon: '🏥', description: 'Health and wellness updates' },
    general: { title: 'General News', icon: '📰', description: 'General news from around the world' },
};

export default function CategoryPage() {
    const params = useParams();
    const category = params.slug;
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);

    const info = categoryInfo[category] || categoryInfo.general;

    useEffect(() => {
        loadArticles();
    }, [category, page]);

    const loadArticles = async () => {
        try {
            setLoading(true);
            setError(null);

            const response = await fetchArticlesByCategory(category, page, 20);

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
                    {/* Category Header */}
                    <section className={styles.categoryHeader}>
                        <div className={styles.categoryIcon}>{info.icon}</div>
                        <h1 className={styles.categoryTitle}>{info.title}</h1>
                        <p className={styles.categoryDescription}>{info.description}</p>
                    </section>

                    {/* Category Tabs */}
                    <CategoryTabs activeCategory={category} />

                    {/* Articles Grid */}
                    {error && (
                        <div className={styles.error}>
                            <p>{error}</p>
                        </div>
                    )}

                    {loading && page === 1 ? (
                        <div className={styles.loading}>
                            <div className={styles.spinner}></div>
                            <p>Loading {info.title.toLowerCase()}...</p>
                        </div>
                    ) : articles.length === 0 ? (
                        <div className={styles.empty}>
                            <p>No articles found in this category yet.</p>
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
