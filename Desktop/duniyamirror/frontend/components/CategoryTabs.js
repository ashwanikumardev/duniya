'use client';

import { useRouter } from 'next/navigation';
import styles from './CategoryTabs.module.css';

const categories = [
    { id: 'all', label: 'All News', icon: '📰' },
    { id: 'sports', label: 'Sports', icon: '⚽' },
    { id: 'technology', label: 'Tech', icon: '💻' },
    { id: 'business', label: 'Business', icon: '💼' },
    { id: 'science', label: 'Science', icon: '🔬' },
    { id: 'entertainment', label: 'Entertainment', icon: '🎬' },
    { id: 'health', label: 'Health', icon: '🏥' },
];

export default function CategoryTabs({ activeCategory = 'all', onCategoryChange }) {
    const router = useRouter();

    const handleCategoryClick = (categoryId) => {
        if (onCategoryChange) {
            onCategoryChange(categoryId);
        } else {
            if (categoryId === 'all') {
                router.push('/');
            } else {
                router.push(`/category/${categoryId}`);
            }
        }
    };

    return (
        <div className={styles.tabs}>
            <div className={styles.container}>
                {categories.map((category) => (
                    <button
                        key={category.id}
                        className={`${styles.tab} ${activeCategory === category.id ? styles.active : ''}`}
                        onClick={() => handleCategoryClick(category.id)}
                    >
                        <span className={styles.icon}>{category.icon}</span>
                        <span className={styles.label}>{category.label}</span>
                    </button>
                ))}
            </div>
        </div>
    );
}
