# 🚀 Quick Start Guide

## Step 1: Configure Backend Environment

Edit `backend/.env` with your credentials:

```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/stock-alert
JWT_SECRET=your_secret_key_here
GEMINI_API_KEY=your_gemini_api_key
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_gmail_app_password
```

### Get Your API Keys:
- **MongoDB**: [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) → Create cluster → Get connection string
- **Gemini API**: [Google AI Studio](https://makersuite.google.com/app/apikey) → Create API key
- **Gmail**: [App Password](https://support.google.com/accounts/answer/185833) → Generate app password

## Step 2: Start Backend

```bash
cd backend
npm start
```

You should see:
```
✅ Connected to MongoDB
🚀 Server running on port 5000
Price monitoring cron job started (runs every 5 minutes)
```

## Step 3: Start Frontend

Open a new terminal:

```bash
cd frontend
npm run dev
```

You should see:
```
VITE v5.x.x ready in xxx ms
➜  Local:   http://localhost:5173/
```

## Step 4: Test the Application

1. Open http://localhost:5173
2. Register a new account
3. Add a stock (try: TCS, INFY, RELIANCE)
4. View AI insights
5. Wait 5 minutes for cron job to run
6. Check your email for alerts

## 📝 Sample Stock Symbols (NSE)

- TCS (Tata Consultancy Services)
- INFY (Infosys)
- RELIANCE (Reliance Industries)
- HDFCBANK (HDFC Bank)
- ICICIBANK (ICICI Bank)
- WIPRO (Wipro)
- SBIN (State Bank of India)

## ⚠️ Troubleshooting

**Backend won't start?**
- Check if MongoDB URI is correct
- Ensure all environment variables are set

**Frontend won't connect?**
- Make sure backend is running on port 5000
- Check browser console for errors

**Stock prices not loading?**
- Verify stock symbol is correct (NSE format)
- Check internet connection

**Emails not sending?**
- Use Gmail App Password, not regular password
- Check spam folder

## 🎯 Next Steps

1. Configure your `.env` file
2. Start both servers
3. Register and add stocks
4. Enjoy automated stock alerts!
