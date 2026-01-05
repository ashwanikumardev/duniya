const express = require('express');
const router = express.Router();
const Article = require('../models/Article');
const summaryService = require('../services/summaryService');

/**
 * GET /api/articles
 * Fetch all articles with pagination
 */
router.get('/', async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 20;
        const skip = (page - 1) * limit;

        const articles = await Article.find()
            .sort({ publishedAt: -1 })
            .skip(skip)
            .limit(limit);

        const total = await Article.countDocuments();

        res.json({
            success: true,
            data: articles,
            pagination: {
                page,
                limit,
                total,
                pages: Math.ceil(total / limit)
            }
        });
    } catch (error) {
        console.error('Error fetching articles:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch articles'
        });
    }
});

/**
 * GET /api/articles/category/:category
 * Fetch articles by category
 */
router.get('/category/:category', async (req, res) => {
    try {
        const { category } = req.params;
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 20;
        const skip = (page - 1) * limit;

        const articles = await Article.find({ category })
            .sort({ publishedAt: -1 })
            .skip(skip)
            .limit(limit);

        const total = await Article.countDocuments({ category });

        res.json({
            success: true,
            data: articles,
            pagination: {
                page,
                limit,
                total,
                pages: Math.ceil(total / limit)
            }
        });
    } catch (error) {
        console.error('Error fetching articles by category:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch articles'
        });
    }
});

/**
 * GET /api/articles/breaking
 * Fetch breaking news
 */
router.get('/breaking', async (req, res) => {
    try {
        const articles = await Article.find({ isBreaking: true })
            .sort({ publishedAt: -1 })
            .limit(5);

        res.json({
            success: true,
            data: articles
        });
    } catch (error) {
        console.error('Error fetching breaking news:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch breaking news'
        });
    }
});

/**
 * POST /api/articles/refresh
 * Trigger news fetch and summarization
 */
router.post('/refresh', async (req, res) => {
    try {
        const { category } = req.body;

        let results;
        if (category && category !== 'all') {
            results = await summaryService.processNewsForCategory(category);
        } else {
            results = await summaryService.processAllCategories();
        }

        res.json({
            success: true,
            message: 'News refresh completed',
            results
        });
    } catch (error) {
        console.error('Error refreshing news:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to refresh news'
        });
    }
});

/**
 * GET /api/articles/stats
 * Get article statistics
 */
router.get('/stats', async (req, res) => {
    try {
        const total = await Article.countDocuments();
        const breaking = await Article.countDocuments({ isBreaking: true });

        const categoryCounts = await Article.aggregate([
            {
                $group: {
                    _id: '$category',
                    count: { $sum: 1 }
                }
            }
        ]);

        const stats = {
            total,
            breaking,
            byCategory: categoryCounts.reduce((acc, item) => {
                acc[item._id] = item.count;
                return acc;
            }, {})
        };

        res.json({
            success: true,
            data: stats
        });
    } catch (error) {
        console.error('Error fetching stats:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch statistics'
        });
    }
});

module.exports = router;
