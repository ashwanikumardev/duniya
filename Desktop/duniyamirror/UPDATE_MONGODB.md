# ⚠️ IMPORTANT: Update MongoDB Connection String

## Please update the following file:

**File:** `backend/.env`

**Line 6:** Change this line:
```
MONGODB_URI=mongodb://localhost:27017/duniyamirror
```

**To this:**
```
MONGODB_URI=mongodb+srv://sdvf:adSVFdbgfhg@cluster0.mfjltg6.mongodb.net/duniyamirror?retryWrites=true&w=majority
```

## Complete .env file should look like:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# MongoDB Configuration
MONGODB_URI=mongodb+srv://sdvf:adSVFdbgfhg@cluster0.mfjltg6.mongodb.net/duniyamirror?retryWrites=true&w=majority

# GNews API
GNEWS_API_KEY=3579d19841495e24ae3c381905e33861

# OpenRouter API
OPENROUTER_API_KEY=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
OPENROUTER_MODEL=google/gemma-2-9b-it:free

# News Fetching Configuration
NEWS_FETCH_INTERVAL=60
MAX_ARTICLES_PER_CATEGORY=10
```

## After updating, save the file and I'll restart the backend!
