const mongoose = require('mongoose');

const keywordSchema = new mongoose.Schema({
    keyword: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    category: {
        type: String,
        enum: ['Education', 'Business', 'AI', 'Tech', 'Finance', 'General'],
        default: 'General'
    },
    trendingDate: {
        type: Date,
        default: Date.now
    },
    used: {
        type: Boolean,
        default: false
    },
    usedAt: {
        type: Date,
        default: null
    },
    blogId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Blog',
        default: null
    },
    searchVolume: {
        type: Number,
        default: 0
    }
}, {
    timestamps: true
});

// Index for faster queries
keywordSchema.index({ keyword: 1 });
keywordSchema.index({ used: 1 });
keywordSchema.index({ trendingDate: -1 });

module.exports = mongoose.model('Keyword', keywordSchema);
