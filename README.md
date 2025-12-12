# StockBuddy - AI-Powered Stock Guidance Platform

🚀 **Professional stock market analysis platform with AI-powered insights**

## Features

### 🤖 AI-Powered Analysis
- **Multi-Scenario Buy/Sell Analysis** - Confidence scoring with bullish/neutral/bearish scenarios
- **5-Factor Risk Assessment** - Comprehensive risk model with behavioral psychology
- **7-Parameter Strength Score** - Letter-graded stock strength analysis
- **Smart Target & Stop-Loss** - 9 targets across 3 strategies (Conservative/Moderate/Aggressive)

### 📊 Advanced Tools
- **Pattern Scanner** - Technical pattern detection with reliability scores
- **Hold/Exit Guidance** - AI-powered holding decisions with warnings
- **Portfolio Analysis** - Risk heatmap, stability score, and priority tasks
- **Market Mood Tracker** - Daily market sentiment and sector performance

### 📰 News & Education
- **3-Layer News Summary** - Simple, Impact, and Beginner-friendly explanations
- **Interactive Learning** - 5 mini-courses with 25 quiz questions
- **Gemini AI Q&A** - Ask any stock market question, get expert answers

### 🔔 Smart Alerts
- **Price Monitoring** - Automated alerts with context
- **Volatility-Based Filtering** - Only meaningful alerts, no noise

## Tech Stack

### Backend
- **Node.js** + **Express** - REST API
- **Supabase** (PostgreSQL) - Database
- **Google Gemini AI** - AI-powered insights
- **Node-cron** - Automated monitoring
- **Nodemailer** - Email notifications

### Frontend
- **React** + **Vite** - Fast, modern UI
- **TailwindCSS** - Professional dark theme
- **React Router** - Navigation
- **Axios** - API communication

## Installation

### Prerequisites
- Node.js v18+
- Supabase account
- Google Gemini API key

### Backend Setup
```bash
cd backend
npm install

# Create .env file
cp .env.example .env

# Add your credentials to .env:
# SUPABASE_URL=your_supabase_url
# SUPABASE_ANON_KEY=your_supabase_key
# JWT_SECRET=your_jwt_secret
# GEMINI_API_KEY=your_gemini_key
# EMAIL_USER=your_email
# EMAIL_PASS=your_email_password

# Start server
npm start
```

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

## Database Setup

Run the SQL schema in Supabase:
```sql
-- See backend/schema.sql for complete database schema
```

## Environment Variables

### Backend (.env)
```
SUPABASE_URL=your_supabase_project_url
SUPABASE_ANON_KEY=your_supabase_anon_key
JWT_SECRET=your_secret_key_here
PORT=5000
GEMINI_API_KEY=your_gemini_api_key
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
FRONTEND_URL=http://localhost:5173
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Stocks
- `GET /api/stocks/user/:userId` - Get user stocks
- `POST /api/stocks` - Add new stock
- `DELETE /api/stocks/:id` - Delete stock

### AI Guidance (13 Enhanced Endpoints)
- `POST /api/guidance/track-stock` - Intraday analysis
- `POST /api/guidance/buy-sell-analysis` - Multi-scenario analysis
- `POST /api/guidance/risk-check` - 5-factor risk assessment
- `POST /api/guidance/generate-levels` - Target & stop-loss
- `POST /api/guidance/pattern-scan` - Pattern detection
- `POST /api/guidance/holding-advice` - Hold/exit guidance
- `POST /api/guidance/strength-score` - 7-parameter scoring
- `GET /api/guidance/portfolio-analysis` - Portfolio check
- `POST /api/guidance/news-summary` - News analysis
- `GET /api/guidance/market-view` - Daily market view
- `GET /api/guidance/education/modules` - Learning modules
- `GET /api/guidance/education/quiz/:id` - Quiz questions
- `POST /api/guidance/education/ask` - Gemini Q&A

### Alerts
- `GET /api/alerts/user/:userId` - Get user alerts
- `POST /api/alerts` - Create alert
- `DELETE /api/alerts/:id` - Delete alert

## Features Overview

### 1. Track My Stock
- Intraday trend analysis
- Support/resistance levels
- Volatility heatmap
- Key insights

### 2. AI Buy/Sell Help
- Confidence score (0-100%)
- 3 scenarios (bullish/neutral/bearish)
- Multi-timeframe analysis
- Entry strategy (Lump sum vs SIP)

### 3. Risk Check
- 5-factor risk model
- Behavioral risk assessment
- Re-evaluation schedule
- Action plan

### 4. Target & Stop-Loss
- 3 strategies (C/M/A)
- 9 total targets
- R:R ratios
- Trailing stop-loss

### 5. Pattern Scan
- Reliability scores
- Multi-timeframe detection
- Psychology explanations
- Confirmation signals

### 6. Should I Hold?
- Hold score (0-100)
- Reasons to hold/exit
- Warning signals
- Alternative actions

### 7. Strength Score
- 7-parameter analysis
- Letter grade (A+ to F)
- Peer comparison
- Trend analysis

### 8. Portfolio Check
- Risk heatmap
- Stability score
- Priority tasks
- Sector allocation

### 9. News Summary
- 3-layer summary
- Sentiment score
- Impact score
- Position impact

### 10. Market View
- Market mood system
- Top 3 risks
- Stocks to watch
- Daily recommendations

### 11. Learn Stocks
- 5 mini-courses
- 25 quiz questions
- Gemini AI Q&A
- Progress tracking

### 12. Smart Alerts
- Context-aware
- Volatility filtering
- Email notifications

## Project Structure

```
Forecast/
├── backend/
│   ├── config/          # Database config
│   ├── controllers/     # Route controllers
│   ├── middleware/      # Auth middleware
│   ├── models/          # Data models
│   ├── routes/          # API routes
│   ├── services/        # Business logic
│   │   ├── aiGuidanceService.js    # Enhanced AI features
│   │   ├── educationService.js     # Quizzes & Q&A
│   │   ├── newsService.js          # News scraping
│   │   ├── cronService.js          # Price monitoring
│   │   └── emailService.js         # Email alerts
│   ├── .env             # Environment variables
│   ├── server.js        # Entry point
│   └── schema.sql       # Database schema
│
├── frontend/
│   ├── src/
│   │   ├── components/  # Reusable components
│   │   ├── context/     # Auth context
│   │   ├── pages/       # 11 feature pages
│   │   ├── utils/       # API utilities
│   │   ├── App.jsx      # Main app
│   │   └── index.css    # Professional dark theme
│   └── package.json
│
└── README.md
```

## Professional Features

### Intelligence Depth
✅ Multi-factor analysis (5-7 parameters per feature)
✅ Confidence scoring
✅ Scenario-based guidance
✅ Behavioral psychology integration

### User Experience
✅ Professional dark theme
✅ Interactive visualizations
✅ Smooth animations
✅ Mobile-responsive

### Production Ready
✅ Error handling
✅ Fallback logic
✅ Security (JWT, bcrypt)
✅ Automated monitoring

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)

## Acknowledgments

- Google Gemini AI for intelligent insights
- Supabase for database infrastructure
- React & Vite for modern frontend
- TailwindCSS for beautiful UI

---

**Status:** ✅ Production Ready | 🚀 Startup Grade | 💯 100% Complete

**Last Updated:** December 2024
