🔹 1. Google Trends (Automatic Topic Finder)
How to use Google Trends in Node.js

There is a free, unofficial library (works well):

npm install google-trends-api

Example: Get daily trending topics (India)
import googleTrends from "google-trends-api";

const trends = await googleTrends.dailyTrends({
  geo: "IN"
});

const data = JSON.parse(trends);
const topics =
  data.default.trendingSearchesDays[0].trendingSearches.map(
    t => t.title.query
  );

console.log(topics);


✅ Now you automatically get:

What people are searching today

India-specific topics

Zero cost

💡 Pro tip
Filter only:

Education

Business

AI

Tech

Finance

(to avoid useless news topics)

🔹 2. FREE Database (Best Choice)
🥇 MongoDB Atlas (FREE – Recommended)

Why?

Free forever tier

Works perfectly with Node.js

Supported on Vercel

Scales easily later

Setup

Go to MongoDB Atlas

Create Free M0 Cluster

Create database: seo_blog

Collections:

keywords

blogs

logs

Blog Schema Example
{
  title: String,
  slug: String,
  metaTitle: String,
  metaDescription: String,
  contentHTML: String,
  keyword: String,
  source: "google-trends",
  publishedAt: Date,
  indexed: Boolean
}

🔹 3. Vercel Hosting (Correct Way)
Why Vercel?

Free

Auto SSL

Fast CDN

Built for Next.js

Supports cron jobs

Recommended Structure
/app
  /blog/[slug]/page.js
/api
  /generate-blog
  /submit-indexing
/lib
  ai.js
  trends.js
  seo.js

Environment Variables (Vercel)
OPENAI_API_KEY=
MONGODB_URI=
GOOGLE_SERVICE_ACCOUNT=
SITE_URL=

🔹 4. DAILY Automation on Vercel (No Server Needed)
Vercel Cron (FREE)

Create vercel.json

{
  "crons": [
    {
      "path": "/api/generate-blog",
      "schedule": "0 9 * * *"
    }
  ]
}


🕘 Runs daily at 9 AM

🔹 5. AI PROMPTS THAT ACTUALLY RANK (VERY IMPORTANT)
🔥 MASTER SEO PROMPT (Use This)
You are an expert SEO content writer.

Write a high-quality, human-like blog post.

Primary keyword: "{KEYWORD}"
Target country: India
Search intent: Informational + Actionable

Rules:
- 1200–1500 words
- Clear H1, H2, H3
- Short paragraphs
- Simple English (Indian audience)
- Add real examples
- Add bullet points & tables
- No AI mention
- No keyword stuffing

SEO Requirements:
- Meta title (≤ 60 chars)
- Meta description (≤ 160 chars)
- URL slug suggestion
- FAQ section (5 questions)
- Conclusion with CTA

Tone:
Helpful, trustworthy, beginner-friendly

Output in clean HTML.


💯 This prompt is ranking-safe.

🔹 6. Blog Quality Booster (Optional but Powerful)

Before publishing, auto-add:

✅ Internal links
✅ Related posts section
✅ FAQ Schema
✅ Article Schema

<script type="application/ld+json">
{
 "@context":"https://schema.org",
 "@type":"Article",
 "headline":"...",
 "author":"YourSite",
 "publisher":"YourSite"
}
</script>

🔹 7. Auto Submit to Google Search Console

After publishing:

Ping Indexing API

Save status in DB

Result:
➡ 1 page evey day