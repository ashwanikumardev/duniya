'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { fetchBlogBySlug } from '../../../lib/api';
import FAQSection from '../../../components/FAQSection';
import styles from './page.module.css';

export default function BlogPostPage() {
    const params = useParams();
    const slug = params?.slug;
    const [blog, setBlog] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (slug) {
            loadBlog();
        }
    }, [slug]);

    const loadBlog = async () => {
        try {
            setLoading(true);
            const response = await fetchBlogBySlug(slug);
            setBlog(response.data);
            setError(null);
        } catch (err) {
            setError('Blog not found or failed to load.');
            console.error('Error loading blog:', err);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className={styles.container}>
                <div className={styles.loading}>
                    <div className={styles.spinner}></div>
                    <p>Loading blog post...</p>
                </div>
            </div>
        );
    }

    if (error || !blog) {
        return (
            <div className={styles.container}>
                <div className={styles.error}>
                    <h2>⚠️ Blog Not Found</h2>
                    <p>{error || 'The blog post you are looking for does not exist.'}</p>
                    <a href="/blog" className={styles.backButton}>
                        ← Back to Blogs
                    </a>
                </div>
            </div>
        );
    }

    const formattedDate = new Date(blog.publishedAt).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    return (
        <>
            {/* SEO Meta Tags */}
            <head>
                <title>{blog.metaTitle}</title>
                <meta name="description" content={blog.metaDescription} />
                <meta property="og:title" content={blog.metaTitle} />
                <meta property="og:description" content={blog.metaDescription} />
                <meta property="og:type" content="article" />
                <meta property="article:published_time" content={blog.publishedAt} />
                <meta name="keywords" content={blog.keyword} />

                {/* JSON-LD Schema */}
                {blog.articleSchema && (
                    <script
                        type="application/ld+json"
                        dangerouslySetInnerHTML={{ __html: JSON.stringify(blog.articleSchema) }}
                    />
                )}
                {blog.faqSchema && (
                    <script
                        type="application/ld+json"
                        dangerouslySetInnerHTML={{ __html: JSON.stringify(blog.faqSchema) }}
                    />
                )}
            </head>

            <article className={styles.container}>
                {/* Header */}
                <header className={styles.header}>
                    <div className={styles.meta}>
                        <span className={styles.keyword}>{blog.keyword}</span>
                        <span className={styles.date}>📅 {formattedDate}</span>
                        <span className={styles.readTime}>⏱️ {blog.readTime || 5} min read</span>
                    </div>

                    <h1 className={styles.title}>{blog.title}</h1>

                    <p className={styles.description}>{blog.metaDescription}</p>

                    <div className={styles.stats}>
                        <span>📝 {blog.wordCount || 0} words</span>
                        <span>🏷️ {blog.source || 'google-trends'}</span>
                    </div>
                </header>

                {/* Main Content */}
                <div
                    className={styles.content}
                    dangerouslySetInnerHTML={{ __html: blog.contentHTML }}
                />

                {/* FAQ Section */}
                {blog.faqSchema && blog.faqSchema.mainEntity && (
                    <FAQSection faqData={blog.faqSchema.mainEntity} />
                )}

                {/* Footer */}
                <footer className={styles.footer}>
                    <a href="/blog" className={styles.backButton}>
                        ← Back to All Blogs
                    </a>
                </footer>
            </article>
        </>
    );
}
