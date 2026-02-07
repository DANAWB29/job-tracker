# Quick Start Guide

## Prerequisites
- Python 3.8+ installed
- Node.js 16+ installed
- Git (optional, for version control)

## Setup (5 minutes)

### 1. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Create database and run migrations
python manage.py makemigrations
python manage.py migrate

# Create admin user (follow prompts)
python manage.py createsuperuser

# Start backend server
python manage.py runserver
```

Backend will run on http://127.0.0.1:8000

### 2. Frontend Setup (New Terminal)

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

Frontend will run on http://localhost:5173

### 3. Access the Application

1. Open http://localhost:5173 in your browser
2. Login with the superuser credentials you created
3. Start adding job applications!

## What's Been Improved

✅ **Modern UI Design**
- Clean, minimal interface with card-based layout
- Color-coded status badges
- Interactive statistics dashboard
- Smooth animations and transitions

✅ **Enhanced Features**
- Filter jobs by status (Applied, Interview, Offer, Rejected)
- Real-time statistics
- User-specific job tracking
- Responsive design for mobile and desktop

✅ **Production Ready**
- Environment variable support
- CORS configuration
- JWT authentication with token refresh
- User association for multi-user support
- Proper error handling

✅ **Deployment Ready**
- Vercel configuration included
- Deployment guides for multiple platforms
- .gitignore for clean repository
- Comprehensive documentation

## Next Steps

1. **Customize**: Modify colors in `frontend/src/index.css` (CSS variables)
2. **Add Features**: Edit/delete jobs, job URL field, salary tracking
3. **Deploy**: Follow `DEPLOYMENT.md` for production deployment
4. **Database**: Switch to PostgreSQL for production (see `DEPLOYMENT.md`)

## File Structure

```
.
├── backend/
│   ├── backend/          # Django settings
│   ├── jobs/             # Jobs app (models, views, serializers)
│   ├── db.sqlite3        # SQLite database (created after migrations)
│   ├── manage.py         # Django management script
│   └── requirements.txt  # Python dependencies
│
├── frontend/
│   ├── src/
│   │   ├── api/          # API client
│   │   ├── auth/         # Authentication
│   │   ├── components/   # React components
│   │   ├── App.jsx       # Main app
│   │   ├── App.css       # Component styles
│   │   └── index.css     # Global styles
│   ├── package.json      # Node dependencies
│   └── vite.config.js    # Vite configuration
│
├── vercel.json           # Vercel deployment config
├── .gitignore            # Git ignore rules
├── README.md             # Project overview
├── DEPLOYMENT.md         # Deployment guide
└── QUICKSTART.md         # This file
```

## Troubleshooting

**Backend won't start:**
- Ensure virtual environment is activated
- Run `pip install -r requirements.txt` again
- Check Python version: `python --version` (should be 3.8+)

**Frontend won't start:**
- Delete `node_modules` and run `npm install` again
- Check Node version: `node --version` (should be 16+)

**Can't login:**
- Ensure backend is running on port 8000
- Verify superuser was created successfully
- Check browser console for errors

**CORS errors:**
- Ensure both servers are running
- Check that frontend is on http://localhost:5173
- Verify CORS settings in `backend/backend/settings.py`

## Support

For issues or questions:
1. Check the error message in browser console (F12)
2. Check backend terminal for Django errors
3. Review `backend/setup_instructions.md` and `frontend/setup_instructions.md`
4. Check `DEPLOYMENT.md` for production issues
