# DuniyaMirror - Quick Start Guide

## 🚀 Getting Started

### Step 1: Set Up MongoDB

**Option A: Local MongoDB**
```bash
# Install MongoDB Community Edition
# Start MongoDB service
mongod
```

**Option B: MongoDB Atlas (Cloud)**
1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a free cluster
3. Get connection string
4. Update `backend/.env`:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/duniyamirror
   ```

### Step 2: Start Backend

```bash
cd backend
npm run dev
```

Expected output:
```
🚀 DuniyaMirror Backend Server
📡 Server running on port 5000
🌐 API: http://localhost:5000
✅ MongoDB Connected
📅 News scheduler started
🚀 Running initial news fetch...
```

### Step 3: Start Frontend

```bash
cd frontend
npm run dev
```

Expected output:
```
- ready started server on 0.0.0.0:3000
- Local: http://localhost:3000
```

### Step 4: Open Browser

Visit: **http://localhost:3000**

---

## 📝 What to Expect

### First Load
- Backend will fetch news from GNews API
- AI will generate summaries (takes 1-2 minutes)
- Articles will appear on homepage

### Homepage Features
- **Hero Section**: DuniyaMirror branding
- **Breaking News**: Auto-rotating carousel
- **Category Tabs**: Filter by Sports, Tech, Business, etc.
- **News Grid**: Cards with summaries
- **Load More**: Pagination

### Category Pages
- Visit `/category/sports`, `/category/technology`, etc.
- Category-specific news with icons

---

## 🧪 Testing Checklist

- [ ] Homepage loads successfully
- [ ] Breaking news carousel rotates
- [ ] Category tabs are clickable
- [ ] News cards display with summaries
- [ ] "Load More" button works
- [ ] Category pages load
- [ ] Responsive on mobile
- [ ] All links work

---

## 🔧 Troubleshooting

### Backend won't start
- Check MongoDB is running
- Verify API keys in `.env`
- Check port 5000 is available

### No articles appearing
- Wait 1-2 minutes for initial fetch
- Check backend console for errors
- Verify GNews API key is valid
- Try manual refresh: `POST http://localhost:5000/api/articles/refresh`

### Frontend errors
- Ensure backend is running first
- Check `.env.local` has correct API URL
- Clear browser cache

---

## 📊 API Endpoints

Test with curl or Postman:

```bash
# Get all articles
curl http://localhost:5000/api/articles

# Get breaking news
curl http://localhost:5000/api/articles/breaking

# Get sports news
curl http://localhost:5000/api/articles/category/sports

# Get statistics
curl http://localhost:5000/api/articles/stats

# Trigger refresh
curl -X POST http://localhost:5000/api/articles/refresh
```

---

## 🎯 Next Steps

1. **Test the platform** - Verify all features work
2. **Customize design** - Adjust colors, fonts, layouts
3. **Add features** - Search, bookmarks, user accounts
4. **Deploy** - Host on Vercel (frontend) + Railway/Heroku (backend)

---

## 📞 Need Help?

Check the main [README.md](file:///c:/Users/ashwi/Desktop/duniyamirror/README.md) for detailed documentation.
