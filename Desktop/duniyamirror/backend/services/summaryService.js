const newsService = require('./newsService');
const aiService = require('./aiService');
const Article = require('../models/Article');

class SummaryService {
    /**
     * Process and summarize news articles for a category
     * @param {string} category - News category
     * @param {number} maxArticles - Maximum articles to process
     * @returns {Promise<Object>} Processing results
     */
    async processNewsForCategory(category, maxArticles = 10) {
        try {
            console.log(`📰 Fetching news for category: ${category}`);

            // Fetch news articles
            const articles = await newsService.fetchNewsByCategory(category, maxArticles);

            if (!articles || articles.length === 0) {
                console.log(`⚠️ No articles found for category: ${category}`);
                return { processed: 0, saved: 0, skipped: 0 };
            }

            console.log(`📝 Processing ${articles.length} articles for ${category}`);

            let processed = 0;
            let saved = 0;
            let skipped = 0;

            for (const article of articles) {
                try {
                    // Check if article already exists
                    const existingArticle = await Article.findOne({ url: article.url });
                    if (existingArticle) {
                        console.log(`⏭️ Skipping duplicate: ${article.title.substring(0, 50)}...`);
                        skipped++;
                        continue;
                    }

                    // Clean article text
                    const articleText = newsService.cleanArticleText(article);

                    // Generate summary with fallback
                    let summary = '';
                    let wordCount = 0;

                    try {
                        const result = await aiService.summarizeArticle(articleText, category, false);

                        if (result.isValid) {
                            summary = result.summary;
                            wordCount = result.wordCount;
                        } else {
                            // Use article description as fallback
                            summary = article.description || article.content?.substring(0, 300) || article.title;
                            wordCount = summary.split(/\s+/).length;
                            console.log(`⚠️ Using fallback summary for: ${article.title.substring(0, 50)}...`);
                        }
                    } catch (aiError) {
                        // If AI fails, use article description as fallback
                        summary = article.description || article.content?.substring(0, 300) || article.title;
                        wordCount = summary.split(/\s+/).length;
                        console.log(`⚠️ AI failed, using fallback for: ${article.title.substring(0, 50)}...`);
                    }

                    // Save to database
                    const newArticle = new Article({
                        headline: article.title,
                        summary: summary,
                        source: article.source,
                        category: category,
                        url: article.url,
                        imageUrl: article.image,
                        publishedAt: new Date(article.publishedAt),
                        isBreaking: false,
                        wordCount: wordCount
                    });

                    await newArticle.save();
                    console.log(`✅ Saved: ${article.title.substring(0, 50)}... (${wordCount} words)`);

                    processed++;
                    saved++;

                    // Add delay to avoid rate limiting
                    await this.delay(1000);

                } catch (error) {
                    console.error(`❌ Error processing article: ${error.message}`);
                    skipped++;
                }
            }

            return { processed, saved, skipped };
        } catch (error) {
            console.error(`❌ Error processing category ${category}:`, error.message);
            throw error;
        }
    }

    /**
     * Process breaking news
     * @returns {Promise<Object>} Processing results
     */
    async processBreakingNews() {
        try {
            console.log('🚨 Fetching breaking news');

            const articles = await newsService.fetchBreakingNews();

            if (!articles || articles.length === 0) {
                console.log('⚠️ No breaking news found');
                return { processed: 0, saved: 0, skipped: 0 };
            }

            let processed = 0;
            let saved = 0;
            let skipped = 0;

            for (const article of articles) {
                try {
                    // Check if article already exists
                    const existingArticle = await Article.findOne({ url: article.url });
                    if (existingArticle) {
                        skipped++;
                        continue;
                    }

                    // Clean article text
                    const articleText = newsService.cleanArticleText(article);

                    // Generate summary with breaking news prompt and fallback
                    let summary = '';
                    let wordCount = 0;

                    try {
                        const result = await aiService.summarizeArticle(articleText, 'general', true);

                        if (result.isValid) {
                            summary = result.summary;
                            wordCount = result.wordCount;
                        } else {
                            // Use article description as fallback
                            summary = article.description || article.content?.substring(0, 200) || article.title;
                            wordCount = summary.split(/\s+/).length;
                            console.log(`⚠️ Using fallback for breaking news: ${article.title.substring(0, 50)}...`);
                        }
                    } catch (aiError) {
                        // If AI fails, use article description as fallback
                        summary = article.description || article.content?.substring(0, 200) || article.title;
                        wordCount = summary.split(/\s+/).length;
                        console.log(`⚠️ AI failed for breaking news, using fallback: ${article.title.substring(0, 50)}...`);
                    }

                    // Save to database
                    const newArticle = new Article({
                        headline: article.title,
                        summary: summary,
                        source: article.source,
                        category: 'breaking',
                        url: article.url,
                        imageUrl: article.image,
                        publishedAt: new Date(article.publishedAt),
                        isBreaking: true,
                        wordCount: wordCount
                    });

                    await newArticle.save();
                    console.log(`🚨 Breaking news saved: ${article.title.substring(0, 50)}...`);

                    processed++;
                    saved++;

                    await this.delay(1000);

                } catch (error) {
                    console.error(`❌ Error processing breaking news: ${error.message}`);
                    skipped++;
                }
            }

            return { processed, saved, skipped };
        } catch (error) {
            console.error('❌ Error processing breaking news:', error.message);
            throw error;
        }
    }

    /**
     * Process all categories
     * @returns {Promise<Object>} Overall processing results
     */
    async processAllCategories() {
        const categories = ['general', 'sports', 'technology', 'business', 'science', 'entertainment', 'health'];
        const results = {};

        console.log('🚀 Starting news processing for all categories');

        // Process breaking news first
        results.breaking = await this.processBreakingNews();

        // Process each category
        for (const category of categories) {
            results[category] = await this.processNewsForCategory(category, 5);
            await this.delay(2000); // Delay between categories
        }

        console.log('✅ All categories processed');
        console.log('📊 Results:', JSON.stringify(results, null, 2));

        return results;
    }

    /**
     * Utility function to add delay
     * @param {number} ms - Milliseconds to delay
     * @returns {Promise}
     */
    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    /**
     * Clean up old articles (older than 7 days)
     * @returns {Promise<number>} Number of articles deleted
     */
    async cleanupOldArticles() {
        try {
            const sevenDaysAgo = new Date();
            sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

            const result = await Article.deleteMany({
                publishedAt: { $lt: sevenDaysAgo }
            });

            console.log(`🗑️ Cleaned up ${result.deletedCount} old articles`);
            return result.deletedCount;
        } catch (error) {
            console.error('❌ Error cleaning up old articles:', error.message);
            throw error;
        }
    }
}

module.exports = new SummaryService();
