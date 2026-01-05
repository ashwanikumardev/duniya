const aiService = require('./aiService');
const Blog = require('../models/Blog');
const Keyword = require('../models/Keyword');
const trendsService = require('./trendsService');

class BlogService {
    constructor() {
        this.minWordCount = 1200;
        this.maxWordCount = 1500;
    }

    /**
     * Generate slug from title
     * @param {string} title - Blog title
     * @returns {string} URL-friendly slug
     */
    generateSlug(title) {
        return title
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-+|-+$/g, '');
    }

    /**
     * Calculate read time based on word count
     * @param {number} wordCount - Number of words
     * @returns {number} Read time in minutes
     */
    calculateReadTime(wordCount) {
        const wordsPerMinute = 200;
        return Math.ceil(wordCount / wordsPerMinute);
    }

    /**
     * Count words in HTML content
     * @param {string} html - HTML content
     * @returns {number} Word count
     */
    countWords(html) {
        // Remove HTML tags and count words
        const text = html.replace(/<[^>]*>/g, ' ');
        const words = text.trim().split(/\s+/);
        return words.length;
    }

    /**
     * Master SEO prompt for blog generation
     * @param {string} keyword - Target keyword
     * @returns {string} The prompt
     */
    getMasterSEOPrompt(keyword) {
        return `You are an expert SEO content writer.

Write a high-quality, human-like blog post.

Primary keyword: "${keyword}"
Target country: India
Search intent: Informational + Actionable

Rules:
- 1200–1500 words
- Clear H1, H2, H3 structure
- Short paragraphs (2-3 sentences max)
- Simple English (Indian audience)
- Add real examples
- Add bullet points & tables where appropriate
- No AI mention
- No keyword stuffing
- Natural, conversational tone

Content Structure:
1. Introduction (100-150 words)
   - Hook the reader
   - Explain what they'll learn
   - Include the keyword naturally

2. Main Content (900-1200 words)
   - Use H2 and H3 headings
   - Break into 4-6 main sections
   - Include examples, statistics, or case studies
   - Use bullet points and numbered lists
   - Add tables if relevant

3. Conclusion (100-150 words)
   - Summarize key points
   - Call to action
   - Encourage engagement

Tone:
Helpful, trustworthy, beginner-friendly, professional

Output in clean HTML format with proper semantic tags (h1, h2, h3, p, ul, ol, table, etc.).
Do not include <html>, <head>, or <body> tags - only the content.`;
    }

    /**
     * Generate meta title from keyword
     * @param {string} keyword - Target keyword
     * @returns {Promise<string>} Meta title (≤60 chars)
     */
    async generateMetaTitle(keyword) {
        const prompt = `Create a compelling SEO meta title for a blog post about "${keyword}".

Requirements:
- Maximum 60 characters
- Include the keyword
- Make it click-worthy
- Professional tone

Output only the meta title, nothing else.`;

        try {
            const title = await aiService.generateSummary(prompt);
            // Ensure it's under 60 characters
            return title.substring(0, 60).trim();
        } catch (error) {
            // Fallback to simple title
            const fallback = `${keyword} - Complete Guide`;
            return fallback.substring(0, 60);
        }
    }

    /**
     * Generate meta description from keyword
     * @param {string} keyword - Target keyword
     * @returns {Promise<string>} Meta description (≤160 chars)
     */
    async generateMetaDescription(keyword) {
        const prompt = `Create a compelling SEO meta description for a blog post about "${keyword}".

Requirements:
- Maximum 160 characters
- Include the keyword
- Make it engaging
- Professional tone
- Include a benefit or value proposition

Output only the meta description, nothing else.`;

        try {
            const description = await aiService.generateSummary(prompt);
            // Ensure it's under 160 characters
            return description.substring(0, 160).trim();
        } catch (error) {
            // Fallback to simple description
            const fallback = `Learn everything about ${keyword}. Complete guide with examples, tips, and actionable insights for beginners and experts.`;
            return fallback.substring(0, 160);
        }
    }

    /**
     * Generate FAQ section
     * @param {string} keyword - Target keyword
     * @returns {Promise<Object>} FAQ data with questions and answers
     */
    async generateFAQ(keyword) {
        const prompt = `Generate 5 frequently asked questions and answers about "${keyword}".

Requirements:
- Questions should be natural and commonly searched
- Answers should be concise (50-80 words each)
- Use simple language
- Include the keyword naturally
- Professional and helpful tone

Output in this exact JSON format:
{
  "questions": [
    {
      "question": "Question text here?",
      "answer": "Answer text here."
    }
  ]
}`;

        try {
            const response = await aiService.generateSummary(prompt);

            // Try to parse JSON response
            const jsonMatch = response.match(/\{[\s\S]*\}/);
            if (jsonMatch) {
                const faqData = JSON.parse(jsonMatch[0]);
                return faqData;
            }

            // Fallback FAQ
            return this.getFallbackFAQ(keyword);
        } catch (error) {
            console.error('❌ Error generating FAQ:', error.message);
            return this.getFallbackFAQ(keyword);
        }
    }

    /**
     * Get fallback FAQ if generation fails
     * @param {string} keyword - Target keyword
     * @returns {Object} Fallback FAQ data
     */
    getFallbackFAQ(keyword) {
        return {
            questions: [
                {
                    question: `What is ${keyword}?`,
                    answer: `${keyword} is an important topic that many people are interested in learning about. This guide covers all the essential information you need to know.`
                },
                {
                    question: `Why is ${keyword} important?`,
                    answer: `Understanding ${keyword} can help you make better decisions and stay informed about current trends and developments.`
                },
                {
                    question: `How can I learn more about ${keyword}?`,
                    answer: `You can learn more by reading this comprehensive guide, following industry experts, and staying updated with the latest news and research.`
                },
                {
                    question: `Who should know about ${keyword}?`,
                    answer: `Anyone interested in staying informed and making educated decisions should have a good understanding of ${keyword}.`
                },
                {
                    question: `When should I use ${keyword}?`,
                    answer: `The information about ${keyword} can be applied in various situations depending on your specific needs and goals.`
                }
            ]
        };
    }

    /**
     * Generate FAQ Schema (JSON-LD)
     * @param {Object} faqData - FAQ data
     * @returns {Object} FAQ Schema
     */
    generateFAQSchema(faqData) {
        return {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": faqData.questions.map(q => ({
                "@type": "Question",
                "name": q.question,
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": q.answer
                }
            }))
        };
    }

    /**
     * Generate Article Schema (JSON-LD)
     * @param {Object} blogData - Blog data
     * @returns {Object} Article Schema
     */
    generateArticleSchema(blogData) {
        return {
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": blogData.title,
            "description": blogData.metaDescription,
            "author": {
                "@type": "Organization",
                "name": "DuniyaMirror"
            },
            "publisher": {
                "@type": "Organization",
                "name": "DuniyaMirror",
                "logo": {
                    "@type": "ImageObject",
                    "url": "https://duniyamirror.com/logo.png"
                }
            },
            "datePublished": blogData.publishedAt,
            "dateModified": blogData.publishedAt,
            "mainEntityOfPage": {
                "@type": "WebPage",
                "@id": `https://duniyamirror.com/blog/${blogData.slug}`
            }
        };
    }

    /**
     * Generate complete blog post
     * @param {string} keyword - Target keyword
     * @returns {Promise<Object>} Generated blog data
     */
    async generateBlogPost(keyword) {
        try {
            console.log(`\n📝 Generating blog post for keyword: "${keyword}"`);

            // Generate meta title and description
            console.log('🔄 Generating meta title and description...');
            const metaTitle = await this.generateMetaTitle(keyword);
            const metaDescription = await this.generateMetaDescription(keyword);

            // Generate main content
            console.log('🔄 Generating main content...');
            const prompt = this.getMasterSEOPrompt(keyword);
            const contentHTML = await aiService.generateBlogContent(prompt);

            // Count words
            const wordCount = this.countWords(contentHTML);
            console.log(`📊 Word count: ${wordCount} words`);

            // Generate FAQ
            console.log('🔄 Generating FAQ section...');
            const faqData = await this.generateFAQ(keyword);

            // Generate title and slug
            const title = metaTitle;
            const slug = this.generateSlug(title);

            // Calculate read time
            const readTime = this.calculateReadTime(wordCount);

            // Create blog data
            const blogData = {
                title,
                slug,
                metaTitle,
                metaDescription,
                contentHTML,
                keyword,
                source: 'google-trends',
                publishedAt: new Date(),
                indexed: false,
                wordCount,
                readTime
            };

            // Generate schemas
            const faqSchema = this.generateFAQSchema(faqData);
            const articleSchema = this.generateArticleSchema(blogData);

            blogData.faqSchema = faqSchema;
            blogData.articleSchema = articleSchema;

            console.log('✅ Blog post generated successfully');
            return { blogData, faqData };
        } catch (error) {
            console.error('❌ Error generating blog post:', error.message);
            throw error;
        }
    }

    /**
     * Save blog post to database
     * @param {Object} blogData - Blog data
     * @param {string} keywordId - Keyword ID
     * @returns {Promise<Object>} Saved blog
     */
    async saveBlogPost(blogData, keywordId) {
        try {
            const blog = new Blog(blogData);
            await blog.save();

            // Mark keyword as used
            if (keywordId) {
                await trendsService.markKeywordAsUsed(keywordId, blog._id);
            }

            console.log(`💾 Blog saved: ${blog.slug}`);
            return blog;
        } catch (error) {
            console.error('❌ Error saving blog post:', error.message);
            throw error;
        }
    }

    /**
     * Generate and save blog post from trending keyword
     * @returns {Promise<Object>} Generated blog
     */
    async generateFromTrendingKeyword() {
        try {
            console.log('\n🚀 Starting blog generation from trending keyword...');

            // Get unused keyword
            const keywordDoc = await trendsService.getUnusedKeyword();

            if (!keywordDoc) {
                console.log('⚠️ No unused keywords available. Fetching new trends...');
                await trendsService.fetchAndSaveTrends();

                // Try again
                const newKeywordDoc = await trendsService.getUnusedKeyword();
                if (!newKeywordDoc) {
                    throw new Error('No keywords available for blog generation');
                }

                return await this.generateAndSave(newKeywordDoc);
            }

            return await this.generateAndSave(keywordDoc);
        } catch (error) {
            console.error('❌ Error in blog generation workflow:', error.message);
            throw error;
        }
    }

    /**
     * Generate and save blog from keyword document
     * @param {Object} keywordDoc - Keyword document
     * @returns {Promise<Object>} Generated blog
     */
    async generateAndSave(keywordDoc) {
        const keyword = keywordDoc.keyword;

        // Generate blog post
        const { blogData, faqData } = await this.generateBlogPost(keyword);

        // Save to database
        const blog = await this.saveBlogPost(blogData, keywordDoc._id);

        console.log('✅ Blog generation workflow complete\n');
        return { blog, faqData };
    }
}

module.exports = new BlogService();
