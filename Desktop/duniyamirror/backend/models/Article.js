const mongoose = require('mongoose');

const articleSchema = new mongoose.Schema({
    headline: {
        type: String,
        required: true,
        trim: true
    },
    summary: {
        type: String,
        required: true,
        trim: true
    },
    source: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true,
        enum: ['general', 'sports', 'technology', 'business', 'science', 'entertainment', 'health', 'breaking']
    },
    url: {
        type: String,
        required: true,
        unique: true
    },
    imageUrl: {
        type: String,
        default: null
    },
    publishedAt: {
        type: Date,
        required: true
    },
    isBreaking: {
        type: Boolean,
        default: false
    },
    wordCount: {
        type: Number,
        default: 0
    }
}, {
    timestamps: true
});

// Index for faster queries
articleSchema.index({ category: 1, publishedAt: -1 });
articleSchema.index({ isBreaking: 1, publishedAt: -1 });
articleSchema.index({ url: 1 });

module.exports = mongoose.model('Article', articleSchema);
