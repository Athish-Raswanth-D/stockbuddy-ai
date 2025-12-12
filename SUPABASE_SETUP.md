# 🚀 Supabase Setup Guide

## Quick Setup (5 minutes)

### Step 1: Create Supabase Account
1. Go to [https://supabase.com](https://supabase.com)
2. Click "Start your project"
3. Sign up with GitHub (recommended) or email

### Step 2: Create New Project
1. Click "New Project"
2. Choose organization (or create one)
3. Enter project details:
   - **Name**: stock-alert
   - **Database Password**: (save this - you won't need it for the app)
   - **Region**: Choose closest to you
4. Click "Create new project"
5. Wait 1-2 minutes for setup

### Step 3: Get API Credentials
1. Go to **Project Settings** (⚙️ icon in sidebar)
2. Click **API** in the left menu
3. Copy these values:
   - **Project URL** → This is your `SUPABASE_URL`
   - **anon/public key** → This is your `SUPABASE_ANON_KEY`

### Step 4: Create Database Tables
1. Go to **SQL Editor** in the sidebar
2. Click **New Query**
3. Copy the entire content from `backend/schema.sql`
4. Paste it into the SQL editor
5. Click **Run** (or press Ctrl+Enter)
6. You should see "Success. No rows returned"

### Step 5: Update .env File
Edit `backend/.env`:

```env
SUPABASE_URL=https://xxxxxxxxxxxxx.supabase.co
SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
JWT_SECRET=my_secret_key_12345
PORT=5000
GEMINI_API_KEY=your_gemini_key_here
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
FRONTEND_URL=http://localhost:5173
```

### Step 6: Start the Backend
```bash
cd backend
npm start
```

You should see:
```
✅ Connected to Supabase
🚀 Server running on port 5000
Price monitoring cron job started (runs every 5 minutes)
```

## ✅ Verify Setup

1. Open http://localhost:5173
2. Register a new account
3. Add a stock (try: TCS, INFY, RELIANCE)
4. Check Supabase dashboard → **Table Editor** → **users** table
5. You should see your user!

## 🔍 Troubleshooting

**"Failed to connect to Supabase"**
- Check if SUPABASE_URL and SUPABASE_ANON_KEY are correct
- Make sure there are no extra spaces
- URL should start with `https://`

**"Table doesn't exist"**
- Go to SQL Editor and run schema.sql again
- Check Table Editor to verify tables were created

**"Invalid API key"**
- Make sure you copied the **anon/public** key, not the service_role key
- The key should start with `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9`

## 📊 View Your Data

Go to Supabase Dashboard → **Table Editor**:
- **users** - All registered users
- **stocks** - All added stocks
- **alerts** - Alert history

## 🎯 Next Steps

1. Get Gemini API key (optional for AI insights)
2. Set up Gmail App Password (optional for email alerts)
3. Start using the app!

---

**Need help?** Check the main README.md or create an issue.
