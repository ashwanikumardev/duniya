const axios = require('axios');

class AIService {
    constructor() {
        this.apiKey = process.env.OPENROUTER_API_KEY;
        this.model = process.env.OPENROUTER_MODEL || 'google/gemma-2-9b-it:free';
        this.baseUrl = 'https://openrouter.ai/api/v1/chat/completions';
    }

    /**
     * Master AI prompt for general news summarization
     * @param {string} articleText - The article text to summarize
     * @returns {string} The prompt
     */
    getMasterPrompt(articleText) {
        return `You are a professional news editor.

Read the news article below and write a factual summary in 50–60 words.

Rules:
- Do NOT copy any sentence from the article
- Do NOT use quotes
- Do NOT add opinions or emotions
- Use simple, neutral language
- Mention key facts: who, what, where, when, numbers
- Write in third person
- Make it suitable for a news app like Inshorts

Article:
${articleText}`;
    }

    /**
     * Web-specific prompt for homepage-friendly summaries
     * @param {string} articleText - The article text to summarize
     * @returns {string} The prompt
     */
    getWebPrompt(articleText) {
        return `Summarize the article below in 45–55 words.

Style:
- Clean and direct
- No emojis
- No exaggeration
- Suitable for web reading
- Short sentences preferred

End with a neutral tone.

Article:
${articleText}`;
    }

    /**
     * Breaking news prompt for urgent news
     * @param {string} articleText - The article text to summarize
     * @returns {string} The prompt
     */
    getBreakingNewsPrompt(articleText) {
        return `Create a breaking news summary in under 40 words.

Rules:
- Focus only on the main event
- Mention place and authority if available
- Avoid background details
- Neutral and factual tone

Article:
${articleText}`;
    }

    /**
     * Sports-specific prompt
     * @param {string} articleText - The article text to summarize
     * @returns {string} The prompt
     */
    getSportsPrompt(articleText) {
        return `Summarize this sports news in 45–55 words.
Focus on the result, score, player performance, and outcome.
Avoid commentary or opinions.

Article:
${articleText}`;
    }

    /**
     * Technology-specific prompt
     * @param {string} articleText - The article text to summarize
     * @returns {string} The prompt
     */
    getTechnologyPrompt(articleText) {
        return `Summarize this technology news in 45–55 words.
Mention product name, company, country, and key update.
Avoid hype words.

Article:
${articleText}`;
    }

    /**
     * Business-specific prompt
     * @param {string} articleText - The article text to summarize
     * @returns {string} The prompt
     */
    getBusinessPrompt(articleText) {
        return `Summarize this business news in 45–55 words.
Mention company, market impact, numbers, and decision taken.

Article:
${articleText}`;
    }

    /**
     * Get appropriate prompt based on category
     * @param {string} category - News category
     * @param {string} articleText - Article text
     * @param {boolean} isBreaking - Whether this is breaking news
     * @returns {string} The appropriate prompt
     */
    getPromptForCategory(category, articleText, isBreaking = false) {
        if (isBreaking) {
            return this.getBreakingNewsPrompt(articleText);
        }

        switch (category.toLowerCase()) {
            case 'sports':
                return this.getSportsPrompt(articleText);
            case 'technology':
                return this.getTechnologyPrompt(articleText);
            case 'business':
                return this.getBusinessPrompt(articleText);
            default:
                return this.getWebPrompt(articleText);
        }
    }

    /**
     * Generate summary using OpenRouter API
     * @param {string} prompt - The prompt to send
     * @returns {Promise<string>} The generated summary
     */
    async generateSummary(prompt) {
        try {
            const response = await axios.post(
                this.baseUrl,
                {
                    model: this.model,
                    messages: [
                        {
                            role: 'user',
                            content: prompt
                        }
                    ],
                    temperature: 0.3,
                    max_tokens: 150
                },
                {
                    headers: {
                        'Authorization': `Bearer ${this.apiKey}`,
                        'Content-Type': 'application/json',
                        'HTTP-Referer': 'https://duniyamirror.com',
                        'X-Title': 'DuniyaMirror'
                    }
                }
            );

            if (response.data && response.data.choices && response.data.choices[0]) {
                const summary = response.data.choices[0].message.content.trim();
                return summary;
            }

            throw new Error('Invalid response from AI service');
        } catch (error) {
            console.error('❌ Error generating summary:', error.message);
            throw error;
        }
    }

    /**
     * Generate blog content using OpenRouter API (for long-form content)
     * @param {string} prompt - The prompt to send
     * @returns {Promise<string>} The generated blog content
     */
    async generateBlogContent(prompt) {
        try {
            const response = await axios.post(
                this.baseUrl,
                {
                    model: this.model,
                    messages: [
                        {
                            role: 'user',
                            content: prompt
                        }
                    ],
                    temperature: 0.7,
                    max_tokens: 4000
                },
                {
                    headers: {
                        'Authorization': `Bearer ${this.apiKey}`,
                        'Content-Type': 'application/json',
                        'HTTP-Referer': 'https://duniyamirror.com',
                        'X-Title': 'DuniyaMirror'
                    }
                }
            );

            if (response.data && response.data.choices && response.data.choices[0]) {
                const content = response.data.choices[0].message.content.trim();
                return content;
            }

            throw new Error('Invalid response from AI service');
        } catch (error) {
            console.error('❌ Error generating blog content:', error.message);
            throw error;
        }
    }

    /**
     * Validate summary quality
     * @param {string} summary - The summary to validate
     * @returns {Promise<boolean>} Whether the summary is valid
     */
    async validateSummary(summary) {
        const wordCount = summary.split(/\s+/).length;

        // Basic validation
        if (wordCount > 70 || wordCount < 30) {
            console.log(`⚠️ Summary word count out of range: ${wordCount} words`);
            return false;
        }

        // Check for emotional/opinion words
        const emotionalWords = ['amazing', 'terrible', 'shocking', 'unbelievable', 'incredible', 'awesome', 'horrible'];
        const hasEmotionalWords = emotionalWords.some(word =>
            summary.toLowerCase().includes(word)
        );

        if (hasEmotionalWords) {
            console.log('⚠️ Summary contains emotional language');
            return false;
        }

        // Check for quotes
        if (summary.includes('"') || summary.includes("'")) {
            console.log('⚠️ Summary contains quotes');
            return false;
        }

        // AI-based validation
        try {
            const validationPrompt = `Check the following summary.

Confirm:
- It is under 60 words
- It is original and not copied
- It contains no opinions or emotional language
- It is suitable for a professional news website

If valid, reply: APPROVED
If not, reply: REWRITE NEEDED

Summary:
${summary}`;

            const validationResponse = await this.generateSummary(validationPrompt);

            if (validationResponse.includes('APPROVED')) {
                return true;
            }

            console.log('⚠️ AI validation failed:', validationResponse);
            return false;
        } catch (error) {
            console.error('❌ Error validating summary:', error.message);
            // If validation fails, use basic validation only
            return wordCount >= 30 && wordCount <= 70 && !hasEmotionalWords;
        }
    }

    /**
     * Generate and validate summary for an article
     * @param {string} articleText - The article text
     * @param {string} category - News category
     * @param {boolean} isBreaking - Whether this is breaking news
     * @returns {Promise<Object>} Object with summary and validation status
     */
    async summarizeArticle(articleText, category, isBreaking = false) {
        try {
            const prompt = this.getPromptForCategory(category, articleText, isBreaking);
            const summary = await this.generateSummary(prompt);
            const isValid = await this.validateSummary(summary);

            const wordCount = summary.split(/\s+/).length;

            return {
                summary,
                isValid,
                wordCount,
                category,
                isBreaking
            };
        } catch (error) {
            console.error('❌ Error summarizing article:', error.message);
            throw error;
        }
    }
}

module.exports = new AIService();
