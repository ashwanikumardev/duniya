const cron = require('node-cron');
const summaryService = require('../services/summaryService');

class NewsScheduler {
    /**
     * Start scheduled news fetching
     */
    start() {
        // Run every hour
        cron.schedule('0 * * * *', async () => {
            console.log('⏰ Scheduled news fetch started');
            try {
                await summaryService.processAllCategories();
                console.log('✅ Scheduled news fetch completed');
            } catch (error) {
                console.error('❌ Scheduled news fetch failed:', error.message);
            }
        });

        // Clean up old articles daily at 2 AM
        cron.schedule('0 2 * * *', async () => {
            console.log('⏰ Scheduled cleanup started');
            try {
                await summaryService.cleanupOldArticles();
                console.log('✅ Scheduled cleanup completed');
            } catch (error) {
                console.error('❌ Scheduled cleanup failed:', error.message);
            }
        });

        console.log('📅 News scheduler started');
        console.log('   - News fetch: Every hour');
        console.log('   - Cleanup: Daily at 2 AM');
    }

    /**
     * Run initial news fetch
     */
    async runInitialFetch() {
        console.log('🚀 Running initial news fetch...');
        try {
            await summaryService.processAllCategories();
            console.log('✅ Initial news fetch completed');
        } catch (error) {
            console.error('❌ Initial news fetch failed:', error.message);
        }
    }
}

module.exports = new NewsScheduler();
