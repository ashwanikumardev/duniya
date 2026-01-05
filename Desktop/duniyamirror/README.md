# DuniyaMirror - News Aggregation Platform

## 🌍 Overview

DuniyaMirror is a modern news aggregation platform that fetches news from GNews API and generates copyright-safe, 50-60 word summaries using AI (Gemma model via OpenRouter). The platform features a clean, fast web interface similar to Inshorts, with a dark mode design and glassmorphism effects.

## 🚀 Features

### News Aggregation
- **AI-Powered Summaries**: 50-60 word copyright-safe summaries using OpenRouter AI
- **Category-Based News**: Sports, Technology, Business, Science, Entertainment, Health
- **Breaking News**: Auto-rotating carousel for urgent news
- **Automated Fetching**: Hourly news updates via cron jobs

### SEO Blog Generation (NEW)
- **Google Trends Integration**: Automatically discovers trending topics in India
- **AI-Generated Content**: 1200-1500 word SEO-optimized blog posts
- **Smart Categorization**: Education, Business, AI, Tech, Finance
- **FAQ Generation**: Automatic FAQ sections with 5 questions per post
- **SEO Optimization**: Meta tags, JSON-LD schemas (Article + FAQ)
- **Daily Automation**: One new blog post generated daily at 9 AM

### Design & UX
- **Modern UI**: Dark mode with glassmorphism effects and smooth animations
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **SEO Optimized**: Proper meta tags and structured data

## 📁 Project Structure

```
duniyamirror/
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── models/
│   │   └── Article.js
│   ├── routes/
│   │   └── articles.js
│   ├── services/
│   │   ├── newsService.js
│   │   ├── aiService.js
│   │   └── summaryService.js
│   ├── jobs/
│   │   └── newsScheduler.js
│   ├── .env
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── app/
│   │   ├── category/
│   │   │   └── [slug]/
│   │   │       ├── page.js
│   │   │       └── page.module.css
│   │   ├── globals.css
│   │   ├── layout.js
│   │   ├── page.js
│   │   └── page.module.css
│   ├── components/
│   │   ├── Header.js
│   │   ├── Header.module.css
│   │   ├── Footer.js
│   │   ├── Footer.module.css
│   │   ├── NewsCard.js
│   │   ├── NewsCard.module.css
│   │   ├── BreakingNews.js
│   │   ├── BreakingNews.module.css
│   │   ├── CategoryTabs.js
│   │   └── CategoryTabs.module.css
│   ├── lib/
│   │   └── api.js
│   ├── .env.local
│   ├── next.config.js
│   └── package.json
└── README.md
```

## 🛠️ Setup Instructions

### Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or cloud instance)
- GNews API Key
- OpenRouter API Key

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables in `.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/duniyamirror
GNEWS_API_KEY=your_gnews_api_key
OPENROUTER_API_KEY=your_openrouter_api_key
OPENROUTER_MODEL=google/gemma-2-9b-it:free
MAX_ARTICLES_PER_CATEGORY=10
```

4. Start the server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables in `.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

4. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## 📡 API Endpoints

### Articles

- `GET /api/articles` - Fetch all articles with pagination
- `GET /api/articles/category/:category` - Fetch articles by category
- `GET /api/articles/breaking` - Fetch breaking news
- `POST /api/articles/refresh` - Trigger news fetch and summarization
- `GET /api/articles/stats` - Get article statistics

### Blogs (NEW)

- `GET /api/blogs` - Fetch all blogs with pagination
- `GET /api/blogs/:slug` - Get single blog by slug
- `GET /api/blogs/stats` - Get blog statistics
- `POST /api/blogs/generate` - Manually trigger blog generation
- `POST /api/blogs/refresh-trends` - Refresh trending topics from Google Trends

### Query Parameters

- `page` - Page number (default: 1)
- `limit` - Items per page (default: 20)

## 🤖 AI Prompts

The platform uses category-specific prompts for optimal summarization:

- **Master Prompt**: General news (50-60 words)
- **Web Prompt**: Homepage-friendly (45-55 words)
- **Breaking News Prompt**: Urgent news (under 40 words)
- **Sports Prompt**: Focus on results and performance
- **Technology Prompt**: Product names and key updates
- **Business Prompt**: Market impact and decisions

## 🎨 Design Features

- **Dark Mode Theme**: Easy on the eyes
- **Glassmorphism**: Modern card designs with blur effects
- **Gradient Accents**: Vibrant purple-blue gradients
- **Smooth Animations**: Fade-ins, hover effects, and transitions
- **Space Mono Font**: Monospace typography for headers
- **Inter Font**: Clean sans-serif for body text

## 🔄 Automated Tasks

### News Aggregation
- **Hourly News Fetch**: Automatically fetches and summarizes news every hour
- **Daily Cleanup**: Removes articles older than 7 days at 2 AM

### Blog Generation (NEW)
- **Daily Trends Refresh**: Fetches trending topics from Google Trends at 8 AM
- **Daily Blog Generation**: Creates one SEO-optimized blog post at 9 AM
- **Automatic Keyword Selection**: Picks unused trending keywords
- **AI Content Creation**: Generates 1200-1500 word articles with FAQ sections

## 📱 Mobile-Ready Architecture

The backend API is designed to support future mobile app development:
- Same API endpoints
- Same data structure
- Same AI summaries
- Only UI changes needed for mobile apps

## 🔒 Copyright Safety

All summaries are:
- Original (not copied from source)
- Factual and neutral
- Under 60 words
- Validated before storage
- Properly attributed to source

## 🚀 Deployment

### Backend Deployment

1. Set up MongoDB (MongoDB Atlas recommended)
2. Configure environment variables
3. Deploy to your preferred platform (Heroku, Railway, DigitalOcean, etc.)

### Frontend Deployment

1. Build the production bundle:
```bash
npm run build
```

2. Deploy to Vercel (recommended for Next.js):
```bash
vercel deploy
```

Or deploy to any static hosting service.

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- **GNews API**: News source
- **Google Trends API**: Trending topics discovery
- **OpenRouter AI**: AI summarization and blog generation (Gemma model)
- **Next.js**: Frontend framework
- **Express**: Backend framework
- **MongoDB**: Database

---

Built with ❤️ for fast, factual, and copyright-safe news consumption.
