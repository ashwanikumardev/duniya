const mongoose = require('mongoose');

const blogSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    slug: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    metaTitle: {
        type: String,
        required: true,
        maxlength: 60
    },
    metaDescription: {
        type: String,
        required: true,
        maxlength: 160
    },
    contentHTML: {
        type: String,
        required: true
    },
    keyword: {
        type: String,
        required: true,
        trim: true
    },
    source: {
        type: String,
        default: 'google-trends'
    },
    publishedAt: {
        type: Date,
        default: Date.now
    },
    indexed: {
        type: Boolean,
        default: false
    },
    faqSchema: {
        type: Object,
        default: null
    },
    articleSchema: {
        type: Object,
        default: null
    },
    wordCount: {
        type: Number,
        default: 0
    },
    readTime: {
        type: Number,
        default: 0
    }
}, {
    timestamps: true
});

// Index for faster queries
blogSchema.index({ slug: 1 });
blogSchema.index({ publishedAt: -1 });
blogSchema.index({ keyword: 1 });

module.exports = mongoose.model('Blog', blogSchema);
