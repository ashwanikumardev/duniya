import './globals.css';

export const metadata = {
    title: 'DuniyaMirror - Your Daily News Digest',
    description: 'Get the latest news in 60 words or less. Fast, factual, and copyright-safe news summaries powered by AI.',
    keywords: 'news, breaking news, world news, technology, sports, business, AI summaries',
    authors: [{ name: 'DuniyaMirror' }],
    openGraph: {
        title: 'DuniyaMirror - Your Daily News Digest',
        description: 'Get the latest news in 60 words or less.',
        type: 'website',
    },
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    );
}
