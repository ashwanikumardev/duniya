'use client';

import { useState } from 'react';
import styles from './FAQSection.module.css';

export default function FAQSection({ faqData }) {
    const [openIndex, setOpenIndex] = useState(null);

    if (!faqData || faqData.length === 0) {
        return null;
    }

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className={styles.container}>
            <h2 className={styles.title}>❓ Frequently Asked Questions</h2>

            <div className={styles.faqList}>
                {faqData.map((item, index) => (
                    <div
                        key={index}
                        className={`${styles.faqItem} ${openIndex === index ? styles.open : ''}`}
                    >
                        <button
                            className={styles.question}
                            onClick={() => toggleFAQ(index)}
                            aria-expanded={openIndex === index}
                        >
                            <span>{item.name}</span>
                            <span className={styles.icon}>
                                {openIndex === index ? '−' : '+'}
                            </span>
                        </button>

                        <div className={styles.answerWrapper}>
                            <div className={styles.answer}>
                                {item.acceptedAnswer?.text}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
