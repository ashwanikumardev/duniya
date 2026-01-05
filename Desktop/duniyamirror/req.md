🎯 GOAL OF THIS STEP

Convert long news articles → 50–60 word original summaries

100% copyright-safe

Neutral, factual, fast

Same summaries work for website + mobile app

🔹 OVERALL FLOW (WEB FIRST)
News API Article
      ↓
Clean Text (Backend)
      ↓
AI Prompt
      ↓
Summary Validation
      ↓
Database
      ↓
Website (now)
      ↓
Mobile App (later)

1️⃣ MASTER AI PROMPT (MOST IMPORTANT)

Use this exact base prompt for all summaries 👇

🔥 MASTER PROMPT (Copy–Paste)
You are a professional news editor.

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
{{ARTICLE_TEXT}}


✅ This alone avoids copyright issues

2️⃣ WEB-SPECIFIC PROMPT (Homepage Friendly)

For your website homepage, summaries should be extra clean & fast to read.

🌐 WEB VERSION PROMPT
Summarize the article below in 45–55 words.

Style:
- Clean and direct
- No emojis
- No exaggeration
- Suitable for web reading
- Short sentences preferred

End with a neutral tone.

Article:
{{ARTICLE_TEXT}}


🟢 Use this for:

Homepage cards

Category pages

SEO-friendly pages

3️⃣ BREAKING NEWS PROMPT (WEB)
🚨 BREAKING NEWS PROMPT
Create a breaking news summary in under 40 words.

Rules:
- Focus only on the main event
- Mention place and authority if available
- Avoid background details
- Neutral and factual tone

Article:
{{ARTICLE_TEXT}}


Best for:

“Breaking” section

Homepage top banner

4️⃣ CATEGORY-BASED PROMPTS (Optional but Powerful)
🏏 SPORTS
Summarize this sports news in 45–55 words.
Focus on the result, score, player performance, and outcome.
Avoid commentary or opinions.

Article:
{{ARTICLE_TEXT}}

💻 TECH
Summarize this technology news in 45–55 words.
Mention product name, company, country, and key update.
Avoid hype words.

Article:
{{ARTICLE_TEXT}}

💼 BUSINESS
Summarize this business news in 45–55 words.
Mention company, market impact, numbers, and decision taken.

Article:
{{ARTICLE_TEXT}}

5️⃣ VALIDATION PROMPT (AUTOMATIC CHECK)

Before saving summary, run this check 👇

✅ SUMMARY CHECK PROMPT
Check the following summary.

Confirm:
- It is under 60 words
- It is original and not copied
- It contains no opinions or emotional language
- It is suitable for a professional news website

If valid, reply: APPROVED
If not, reply: REWRITE NEEDED


This replaces human editor at early stage.

6️⃣ DATABASE FORMAT (WEB-FIRST FRIENDLY)

Store once, use everywhere 👇

{
  "headline": "India launches new satellite",
  "summary": "India successfully launched a new satellite into orbit on Monday as part of its space research program. The mission aims to improve communication and navigation services, according to officials.",
  "source": "Reuters",
  "category": "Science",
  "url": "https://originalnews.com/article",
  "published_at": "2026-01-01T10:00:00Z"
}


👉 Same data powers:

Website now

Android app later

iOS app later

7️⃣ HOW THIS SCALES TO APP (NO CHANGE NEEDED)

When you build the app:

Same API

Same summaries

Same database

Only UI changes

That’s exactly how Inshorts scaled fast.

8️⃣ COMMON MISTAKES (DON’T DO THIS ❌)

Feeding full article HTML to AI

Asking AI to “rewrite article”

Allowing emotional words

Removing source name

Publishing without link-back

this is oprn router api key - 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

use google/gemma-3n-e2b-it:free for the rewrite the article and 

https://gnews.io/ api key for the article

3579d19841495e24ae3c381905e33861