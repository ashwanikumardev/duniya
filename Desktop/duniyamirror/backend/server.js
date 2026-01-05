require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/database');
const articleRoutes = require('./routes/articles');
const blogRoutes = require('./routes/blogs');
const newsScheduler = require('./jobs/newsScheduler');
const blogScheduler = require('./jobs/blogScheduler');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Connect to database
connectDB();

// Routes
app.get('/', (req, res) => {
    res.json({
        message: 'DuniyaMirror API',
        version: '1.0.0',
        endpoints: {
            articles: '/api/articles',
            category: '/api/articles/category/:category',
            breaking: '/api/articles/breaking',
            refresh: '/api/articles/refresh',
            stats: '/api/articles/stats',
            blogs: '/api/blogs',
            blogBySlug: '/api/blogs/:slug',
            generateBlog: '/api/blogs/generate',
            refreshTrends: '/api/blogs/refresh-trends',
            blogStats: '/api/blogs/stats'
        }
    });
});

app.use('/api/articles', articleRoutes);
app.use('/api/blogs', blogRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        success: false,
        error: 'Something went wrong!'
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`\n🚀 DuniyaMirror Backend Server`);
    console.log(`📡 Server running on port ${PORT}`);
    console.log(`🌐 API: http://localhost:${PORT}`);
    console.log(`📚 Docs: http://localhost:${PORT}\n`);

    // Start news scheduler
    newsScheduler.start();

    // Start blog scheduler
    blogScheduler.start();

    // Run initial fetch after 5 seconds
    setTimeout(() => {
        newsScheduler.runInitialFetch();
    }, 5000);
});

module.exports = app;
