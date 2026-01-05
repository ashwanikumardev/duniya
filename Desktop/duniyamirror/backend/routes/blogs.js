const express = require('express');
const router = express.Router();
const Blog = require('../models/Blog');
const blogService = require('../services/blogService');
const trendsService = require('../services/trendsService');

/**
 * GET /api/blogs
 * Fetch all blogs with pagination
 */
router.get('/', async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 20;
        const skip = (page - 1) * limit;

        const blogs = await Blog.find()
            .sort({ publishedAt: -1 })
            .skip(skip)
            .limit(limit)
            .select('-contentHTML -faqSchema -articleSchema');

        const total = await Blog.countDocuments();

        res.json({
            success: true,
            data: blogs,
            pagination: {
                page,
                limit,
                total,
                pages: Math.ceil(total / limit)
            }
        });
    } catch (error) {
        console.error('Error fetching blogs:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch blogs'
        });
    }
});

/**
 * GET /api/blogs/stats
 * Get blog statistics
 */
router.get('/stats', async (req, res) => {
    try {
        const totalBlogs = await Blog.countDocuments();
        const indexedBlogs = await Blog.countDocuments({ indexed: true });
        const recentBlogs = await Blog.find()
            .sort({ publishedAt: -1 })
            .limit(5)
            .select('title slug publishedAt wordCount');

        res.json({
            success: true,
            data: {
                total: totalBlogs,
                indexed: indexedBlogs,
                unindexed: totalBlogs - indexedBlogs,
                recent: recentBlogs
            }
        });
    } catch (error) {
        console.error('Error fetching blog stats:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch blog statistics'
        });
    }
});

/**
 * GET /api/blogs/:slug
 * Get single blog by slug
 */
router.get('/:slug', async (req, res) => {
    try {
        const { slug } = req.params;

        const blog = await Blog.findOne({ slug });

        if (!blog) {
            return res.status(404).json({
                success: false,
                error: 'Blog not found'
            });
        }

        res.json({
            success: true,
            data: blog
        });
    } catch (error) {
        console.error('Error fetching blog:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to fetch blog'
        });
    }
});

/**
 * POST /api/blogs/generate
 * Manually trigger blog generation
 */
router.post('/generate', async (req, res) => {
    try {
        console.log('\n🚀 Manual blog generation triggered');

        // First, fetch and save new trends
        await trendsService.fetchAndSaveTrends();

        // Generate blog from trending keyword
        const result = await blogService.generateFromTrendingKeyword();

        res.json({
            success: true,
            message: 'Blog generated successfully',
            data: {
                blog: result.blog,
                faq: result.faqData
            }
        });
    } catch (error) {
        console.error('Error generating blog:', error);
        res.status(500).json({
            success: false,
            error: error.message || 'Failed to generate blog'
        });
    }
});

/**
 * POST /api/blogs/refresh-trends
 * Manually trigger trends refresh
 */
router.post('/refresh-trends', async (req, res) => {
    try {
        console.log('\n🔄 Manual trends refresh triggered');

        const keywords = await trendsService.fetchAndSaveTrends();

        res.json({
            success: true,
            message: 'Trends refreshed successfully',
            data: {
                keywordsSaved: keywords.length,
                keywords: keywords.map(k => ({
                    keyword: k.keyword,
                    category: k.category
                }))
            }
        });
    } catch (error) {
        console.error('Error refreshing trends:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to refresh trends'
        });
    }
});

module.exports = router;
