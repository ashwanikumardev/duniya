const googleTrends = require('google-trends-api');
const Keyword = require('../models/Keyword');

class TrendsService {
    constructor() {
        this.geo = 'IN'; // India
        this.relevantCategories = ['education', 'business', 'ai', 'tech', 'finance', 'technology', 'startup', 'investment'];
    }

    /**
     * Fetch daily trending topics from Google Trends
     * @returns {Promise<Array>} Array of trending topics
     */
    async fetchDailyTrends() {
        try {
            console.log('📊 Fetching daily trends from Google Trends...');

            const trends = await googleTrends.dailyTrends({
                geo: this.geo
            });

            const data = JSON.parse(trends);

            if (!data.default || !data.default.trendingSearchesDays) {
                console.log('⚠️ No trending data available');
                return [];
            }

            const topics = data.default.trendingSearchesDays[0].trendingSearches.map(t => ({
                title: t.title.query,
                traffic: t.formattedTraffic || 'N/A',
                articles: t.articles || []
            }));

            console.log(`✅ Fetched ${topics.length} trending topics`);
            return topics;
        } catch (error) {
            console.error('❌ Error fetching Google Trends:', error.message);
            return [];
        }
    }

    /**
     * Filter topics by relevant categories
     * @param {Array} topics - Array of trending topics
     * @returns {Array} Filtered topics
     */
    filterRelevantTopics(topics) {
        const filtered = topics.filter(topic => {
            const titleLower = topic.title.toLowerCase();

            // Check if topic contains any relevant category keywords
            return this.relevantCategories.some(category =>
                titleLower.includes(category)
            );
        });

        console.log(`🔍 Filtered ${filtered.length} relevant topics from ${topics.length} total`);
        return filtered;
    }

    /**
     * Categorize a topic based on keywords
     * @param {string} topic - Topic title
     * @returns {string} Category name
     */
    categorizeTopics(topic) {
        const titleLower = topic.toLowerCase();

        if (titleLower.includes('education') || titleLower.includes('learning') || titleLower.includes('course')) {
            return 'Education';
        } else if (titleLower.includes('business') || titleLower.includes('startup') || titleLower.includes('company')) {
            return 'Business';
        } else if (titleLower.includes('ai') || titleLower.includes('artificial intelligence') || titleLower.includes('machine learning')) {
            return 'AI';
        } else if (titleLower.includes('tech') || titleLower.includes('technology') || titleLower.includes('software')) {
            return 'Tech';
        } else if (titleLower.includes('finance') || titleLower.includes('investment') || titleLower.includes('stock') || titleLower.includes('market')) {
            return 'Finance';
        }

        return 'General';
    }

    /**
     * Save trending topics to database
     * @param {Array} topics - Array of trending topics
     * @returns {Promise<Array>} Saved keywords
     */
    async saveTopicsToDatabase(topics) {
        try {
            const savedKeywords = [];

            for (const topic of topics) {
                const category = this.categorizeTopics(topic.title);

                // Check if keyword already exists
                const existing = await Keyword.findOne({ keyword: topic.title });

                if (!existing) {
                    const keyword = new Keyword({
                        keyword: topic.title,
                        category: category,
                        trendingDate: new Date(),
                        used: false
                    });

                    await keyword.save();
                    savedKeywords.push(keyword);
                    console.log(`💾 Saved keyword: ${topic.title} (${category})`);
                } else {
                    console.log(`⏭️ Keyword already exists: ${topic.title}`);
                }
            }

            return savedKeywords;
        } catch (error) {
            console.error('❌ Error saving topics to database:', error.message);
            return [];
        }
    }

    /**
     * Get unused keyword for blog generation
     * @returns {Promise<Object>} Unused keyword
     */
    async getUnusedKeyword() {
        try {
            const keyword = await Keyword.findOne({ used: false })
                .sort({ trendingDate: -1 });

            if (!keyword) {
                console.log('⚠️ No unused keywords available');
                return null;
            }

            return keyword;
        } catch (error) {
            console.error('❌ Error getting unused keyword:', error.message);
            return null;
        }
    }

    /**
     * Mark keyword as used
     * @param {string} keywordId - Keyword ID
     * @param {string} blogId - Blog ID
     */
    async markKeywordAsUsed(keywordId, blogId) {
        try {
            await Keyword.findByIdAndUpdate(keywordId, {
                used: true,
                usedAt: new Date(),
                blogId: blogId
            });

            console.log(`✅ Marked keyword as used: ${keywordId}`);
        } catch (error) {
            console.error('❌ Error marking keyword as used:', error.message);
        }
    }

    /**
     * Fetch and save trending topics (main workflow)
     * @returns {Promise<Array>} Saved keywords
     */
    async fetchAndSaveTrends() {
        try {
            console.log('\n🚀 Starting Google Trends fetch workflow...');

            // Fetch trending topics
            const topics = await this.fetchDailyTrends();

            if (topics.length === 0) {
                return [];
            }

            // Filter relevant topics
            const relevantTopics = this.filterRelevantTopics(topics);

            if (relevantTopics.length === 0) {
                console.log('⚠️ No relevant topics found, using all topics');
                // If no relevant topics, use top 5 general topics
                const topTopics = topics.slice(0, 5);
                return await this.saveTopicsToDatabase(topTopics);
            }

            // Save to database
            const savedKeywords = await this.saveTopicsToDatabase(relevantTopics);

            console.log(`✅ Workflow complete: ${savedKeywords.length} new keywords saved\n`);
            return savedKeywords;
        } catch (error) {
            console.error('❌ Error in fetch and save workflow:', error.message);
            return [];
        }
    }
}

module.exports = new TrendsService();
