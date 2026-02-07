# Deployment Guide for Vercel

## Important Notes

⚠️ **Django on Vercel Limitations**: Vercel's serverless functions have limitations for Django applications. For a production job tracker, consider these alternatives:

### Recommended Deployment Options:

1. **Railway** (Recommended for Django)
   - Full Django support with persistent database
   - Easy PostgreSQL integration
   - Simple deployment from GitHub
   - Free tier available

2. **Render**
   - Native Django support
   - Free PostgreSQL database
   - Auto-deploy from GitHub

3. **Heroku**
   - Traditional Django hosting
   - Robust database options

4. **DigitalOcean App Platform**
   - Full Django support
   - Managed databases

## Vercel Deployment (Frontend Only)

Since Vercel is optimized for frontend applications, here's how to deploy:

### Option 1: Frontend on Vercel + Backend Elsewhere

1. **Deploy Backend to Railway/Render:**
   - Push backend code to a separate repository
   - Connect to Railway or Render
   - Get your backend API URL (e.g., `https://your-app.railway.app`)

2. **Deploy Frontend to Vercel:**
   ```bash
   cd frontend
   vercel
   ```

3. **Set Environment Variable:**
   In Vercel dashboard, add:
   ```
   VITE_API_URL=https://your-backend-api.railway.app/api
   ```

### Option 2: Full Stack on Railway (Recommended)

1. **Create Railway Account**: https://railway.app

2. **Create New Project from GitHub**

3. **Add PostgreSQL Database**:
   - Click "New" → "Database" → "PostgreSQL"
   - Railway will provide DATABASE_URL

4. **Configure Environment Variables**:
   ```
   SECRET_KEY=your-secret-key-here
   DEBUG=False
   ALLOWED_HOSTS=.railway.app
   DATABASE_URL=${{Postgres.DATABASE_URL}}
   ```

5. **Update settings.py for PostgreSQL**:
   ```python
   import dj_database_url
   
   DATABASES = {
       'default': dj_database_url.config(
           default='sqlite:///db.sqlite3',
           conn_max_age=600
       )
   }
   ```

6. **Add to requirements.txt**:
   ```
   dj-database-url
   psycopg2-binary
   gunicorn
   ```

7. **Create Procfile**:
   ```
   web: gunicorn backend.wsgi --log-file -
   ```

8. **Deploy**: Railway auto-deploys on git push

## Local Development

1. **Backend**:
   ```bash
   cd backend
   python -m venv venv
   venv\Scripts\activate  # Windows
   pip install -r requirements.txt
   python manage.py migrate
   python manage.py createsuperuser
   python manage.py runserver
   ```

2. **Frontend**:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

## Environment Variables

### Backend (.env)
```
SECRET_KEY=your-secret-key
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1
CORS_ALLOWED_ORIGINS=http://localhost:5173
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:8000/api
```

## Database Migration

For production with PostgreSQL:

```bash
python manage.py migrate
python manage.py createsuperuser
```

## Testing Deployment

1. Create a test user via Django admin
2. Login to the frontend
3. Add a few job applications
4. Test filtering and navigation

## Troubleshooting

- **CORS errors**: Check CORS_ALLOWED_ORIGINS includes your frontend URL
- **401 errors**: Verify JWT token is being sent in headers
- **Database errors**: Ensure migrations are run on production database
- **Static files**: Run `python manage.py collectstatic` for production
