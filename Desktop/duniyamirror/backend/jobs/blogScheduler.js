const cron = require('node-cron');
const blogService = require('../services/blogService');
const trendsService = require('../services/trendsService');

class BlogScheduler {
    constructor() {
        this.dailyBlogJob = null;
        this.trendsRefreshJob = null;
    }

    /**
     * Start all scheduled jobs
     */
    start() {
        console.log('\n📅 Starting blog scheduler...');

        // Daily blog generation at 9 AM
        this.dailyBlogJob = cron.schedule('0 9 * * *', async () => {
            console.log('\n⏰ Running scheduled blog generation (9 AM)...');
            await this.generateDailyBlog();
        });

        // Refresh trends daily at 8 AM (before blog generation)
        this.trendsRefreshJob = cron.schedule('0 8 * * *', async () => {
            console.log('\n⏰ Running scheduled trends refresh (8 AM)...');
            await this.refreshTrends();
        });

        console.log('✅ Blog scheduler started');
        console.log('   - Daily blog generation: 9:00 AM');
        console.log('   - Trends refresh: 8:00 AM\n');
    }

    /**
     * Stop all scheduled jobs
     */
    stop() {
        if (this.dailyBlogJob) {
            this.dailyBlogJob.stop();
        }
        if (this.trendsRefreshJob) {
            this.trendsRefreshJob.stop();
        }
        console.log('🛑 Blog scheduler stopped');
    }

    /**
     * Generate daily blog post
     */
    async generateDailyBlog() {
        try {
            console.log('🚀 Generating daily blog post...');

            const result = await blogService.generateFromTrendingKeyword();

            console.log('✅ Daily blog generated successfully');
            console.log(`   - Title: ${result.blog.title}`);
            console.log(`   - Slug: ${result.blog.slug}`);
            console.log(`   - Word Count: ${result.blog.wordCount}`);
            console.log(`   - Keyword: ${result.blog.keyword}\n`);

            return result;
        } catch (error) {
            console.error('❌ Error generating daily blog:', error.message);
            return null;
        }
    }

    /**
     * Refresh trending topics
     */
    async refreshTrends() {
        try {
            console.log('🔄 Refreshing trending topics...');

            const keywords = await trendsService.fetchAndSaveTrends();

            console.log(`✅ Trends refreshed: ${keywords.length} new keywords saved\n`);

            return keywords;
        } catch (error) {
            console.error('❌ Error refreshing trends:', error.message);
            return [];
        }
    }

    /**
     * Run initial blog generation (for testing)
     */
    async runInitialGeneration() {
        console.log('\n🎬 Running initial blog generation...');

        // First refresh trends
        await this.refreshTrends();

        // Then generate a blog
        await this.generateDailyBlog();
    }
}

module.exports = new BlogScheduler();
