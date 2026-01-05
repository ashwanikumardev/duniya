const axios = require('axios');

class NewsService {
    constructor() {
        this.apiKey = process.env.GNEWS_API_KEY;
        this.baseUrl = 'https://gnews.io/api/v4';
        this.maxArticles = parseInt(process.env.MAX_ARTICLES_PER_CATEGORY) || 10;
    }

    /**
     * Fetch news articles by category
     * @param {string} category - News category (general, sports, technology, business, etc.)
     * @param {number} max - Maximum number of articles to fetch
     * @returns {Promise<Array>} Array of news articles
     */
    async fetchNewsByCategory(category, max = this.maxArticles) {
        try {
            const response = await axios.get(`${this.baseUrl}/top-headlines`, {
                params: {
                    category: category === 'general' ? null : category,
                    lang: 'en',
                    max: max,
                    apikey: this.apiKey
                }
            });

            if (response.data && response.data.articles) {
                return response.data.articles.map(article => ({
                    title: article.title,
                    description: article.description,
                    content: article.content,
                    url: article.url,
                    image: article.image,
                    publishedAt: article.publishedAt,
                    source: article.source.name
                }));
            }

            return [];
        } catch (error) {
            console.error(`❌ Error fetching news for category ${category}:`, error.message);
            return [];
        }
    }

    /**
     * Fetch breaking news
     * @returns {Promise<Array>} Array of breaking news articles
     */
    async fetchBreakingNews() {
        try {
            const response = await axios.get(`${this.baseUrl}/top-headlines`, {
                params: {
                    lang: 'en',
                    max: 5,
                    apikey: this.apiKey
                }
            });

            if (response.data && response.data.articles) {
                return response.data.articles.slice(0, 3).map(article => ({
                    title: article.title,
                    description: article.description,
                    content: article.content,
                    url: article.url,
                    image: article.image,
                    publishedAt: article.publishedAt,
                    source: article.source.name
                }));
            }

            return [];
        } catch (error) {
            console.error('❌ Error fetching breaking news:', error.message);
            return [];
        }
    }

    /**
     * Fetch news by search query
     * @param {string} query - Search query
     * @param {number} max - Maximum number of articles
     * @returns {Promise<Array>} Array of news articles
     */
    async searchNews(query, max = this.maxArticles) {
        try {
            const response = await axios.get(`${this.baseUrl}/search`, {
                params: {
                    q: query,
                    lang: 'en',
                    max: max,
                    apikey: this.apiKey
                }
            });

            if (response.data && response.data.articles) {
                return response.data.articles.map(article => ({
                    title: article.title,
                    description: article.description,
                    content: article.content,
                    url: article.url,
                    image: article.image,
                    publishedAt: article.publishedAt,
                    source: article.source.name
                }));
            }

            return [];
        } catch (error) {
            console.error(`❌ Error searching news for query "${query}":`, error.message);
            return [];
        }
    }

    /**
     * Clean and extract text from article
     * @param {Object} article - Article object
     * @returns {string} Cleaned article text
     */
    cleanArticleText(article) {
        let text = '';

        if (article.title) text += article.title + '. ';
        if (article.description) text += article.description + ' ';
        if (article.content) text += article.content;

        // Remove HTML tags
        text = text.replace(/<[^>]*>/g, '');

        // Remove extra whitespace
        text = text.replace(/\s+/g, ' ').trim();

        // Limit to reasonable length for AI processing
        if (text.length > 2000) {
            text = text.substring(0, 2000);
        }

        return text;
    }
}

module.exports = new NewsService();
