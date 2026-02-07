# 🚀 Deployment Guide

## Quick Start: Push to GitHub

### Step 1: Initialize Git Repository

```bash
# In your project root
git init
git add .
git commit -m "Initial commit: Job Tracker with modern UI and edit features"
```

### Step 2: Create GitHub Repository

1. Go to https://github.com/new
2. Repository name: `job-tracker`
3. Description: "Modern job application tracker with React and Django"
4. Choose Public or Private
5. **Don't** initialize with README (we already have files)
6. Click "Create repository"

### Step 3: Push to GitHub

```bash
# Replace YOUR_USERNAME with your GitHub username
git remote add origin https://github.com/YOUR_USERNAME/job-tracker.git
git branch -M main
git push -u origin main
```

## 🌐 Hosting Options

### Option 1: Railway (Recommended - Full Stack)

**Best for:** Complete Django + React deployment with database

#### Setup:

1. **Sign up**: https://railway.app
2. **New Project** → "Deploy from GitHub repo"
3. **Select your repository**
4. **Add PostgreSQL database**:
   - Click "New" → "Database" → "PostgreSQL"
   - Railway will provide DATABASE_URL

5. **Configure Environment Variables**:
   ```
   SECRET_KEY=your-secret-key-here-generate-new-one
   DEBUG=False
   ALLOWED_HOSTS=.railway.app
   DATABASE_URL=${{Postgres.DATABASE_URL}}
   CORS_ALLOWED_ORIGINS=https://your-frontend-url.railway.app
   ```

6. **Update `backend/requirements.txt`**:
   ```
   Django==5.1.5
   djangorestframework==3.15.2
   djangorestframework-simplejwt==5.4.0
   django-cors-headers==4.6.0
   PyJWT==2.10.1
   dj-database-url==2.1.0
   psycopg2-binary==2.9.9
   gunicorn==21.2.0
   whitenoise==6.6.0
   ```

7. **Create `backend/Procfile`**:
   ```
   web: gunicorn backend.wsgi --log-file -
   ```

8. **Update `backend/backend/settings.py`**:
   ```python
   import dj_database_url
   
   # Database
   DATABASES = {
       'default': dj_database_url.config(
           default='sqlite:///db.sqlite3',
           conn_max_age=600
       )
   }
   
   # Static files
   MIDDLEWARE.insert(1, 'whitenoise.middleware.WhiteNoiseMiddleware')
   STATICFILES_STORAGE = 'whitenoise.storage.CompressedManifestStaticFilesStorage'
   ```

9. **Deploy**: Railway auto-deploys on push

#### Frontend on Railway:

1. **New Service** → "Deploy from GitHub"
2. **Select same repository**
3. **Root Directory**: `frontend`
4. **Build Command**: `npm install && npm run build`
5. **Start Command**: `npm run preview`
6. **Environment Variables**:
   ```
   VITE_API_URL=https://your-backend-url.railway.app/api
   ```

### Option 2: Render (Free Tier Available)

**Best for:** Free hosting with PostgreSQL

#### Backend on Render:

1. **Sign up**: https://render.com
2. **New** → "Web Service"
3. **Connect GitHub repository**
4. **Configure**:
   - Name: `job-tracker-backend`
   - Environment: `Python 3`
   - Build Command: `pip install -r backend/requirements.txt`
   - Start Command: `cd backend && gunicorn backend.wsgi:application`
   - Add PostgreSQL database

5. **Environment Variables**:
   ```
   SECRET_KEY=your-secret-key
   DEBUG=False
   ALLOWED_HOSTS=.onrender.com
   DATABASE_URL=<from Render PostgreSQL>
   CORS_ALLOWED_ORIGINS=https://your-frontend.onrender.com
   ```

#### Frontend on Render:

1. **New** → "Static Site"
2. **Connect repository**
3. **Configure**:
   - Build Command: `cd frontend && npm install && npm run build`
   - Publish Directory: `frontend/dist`
4. **Environment Variables**:
   ```
   VITE_API_URL=https://your-backend.onrender.com/api
   ```

### Option 3: Vercel (Frontend) + Railway (Backend)

**Best for:** Fast frontend deployment

#### Backend on Railway (see Option 1)

#### Frontend on Vercel:

1. **Sign up**: https://vercel.com
2. **Import Project** → Select GitHub repo
3. **Configure**:
   - Framework Preset: Vite
   - Root Directory: `frontend`
   - Build Command: `npm run build`
   - Output Directory: `dist`

4. **Environment Variables**:
   ```
   VITE_API_URL=https://your-backend.railway.app/api
   ```

5. **Deploy**: Vercel auto-deploys on push

### Option 4: Heroku (Traditional)

**Best for:** Established platform

#### Setup:

1. **Install Heroku CLI**: https://devcenter.heroku.com/articles/heroku-cli
2. **Login**: `heroku login`
3. **Create app**: `heroku create job-tracker-app`
4. **Add PostgreSQL**: `heroku addons:create heroku-postgresql:mini`
5. **Set environment variables**:
   ```bash
   heroku config:set SECRET_KEY=your-secret-key
   heroku config:set DEBUG=False
   heroku config:set ALLOWED_HOSTS=.herokuapp.com
   ```
6. **Deploy**: `git push heroku main`

## 📝 Pre-Deployment Checklist

### Backend:

- [ ] Update `SECRET_KEY` (generate new one for production)
- [ ] Set `DEBUG=False`
- [ ] Configure `ALLOWED_HOSTS`
- [ ] Set up PostgreSQL (not SQLite)
- [ ] Add `gunicorn` to requirements.txt
- [ ] Create `Procfile`
- [ ] Configure CORS for frontend URL
- [ ] Run `python manage.py collectstatic`
- [ ] Run migrations on production database

### Frontend:

- [ ] Set `VITE_API_URL` to production backend
- [ ] Test build locally: `npm run build`
- [ ] Check for console errors
- [ ] Test API connection
- [ ] Verify authentication works

### Security:

- [ ] Generate new `SECRET_KEY` for production
- [ ] Never commit `.env` files
- [ ] Use environment variables for secrets
- [ ] Enable HTTPS (most platforms do this automatically)
- [ ] Set secure CORS origins

## 🔧 Environment Variables

### Backend (.env):
```
SECRET_KEY=your-production-secret-key-here
DEBUG=False
ALLOWED_HOSTS=your-domain.com,.railway.app
DATABASE_URL=postgresql://user:pass@host:5432/dbname
CORS_ALLOWED_ORIGINS=https://your-frontend.com
```

### Frontend (.env):
```
VITE_API_URL=https://your-backend.com/api
```

## 🎯 Quick Commands

### Generate Django Secret Key:
```python
python -c "from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())"
```

### Test Production Build Locally:

**Backend:**
```bash
cd backend
pip install -r requirements.txt
python manage.py collectstatic --noinput
gunicorn backend.wsgi
```

**Frontend:**
```bash
cd frontend
npm run build
npm run preview
```

## 🚀 Recommended: Railway Full Stack

**Why Railway?**
- ✅ Easy setup
- ✅ Free PostgreSQL
- ✅ Auto-deploy on push
- ✅ Environment variables
- ✅ Logs and monitoring
- ✅ Custom domains
- ✅ Great for Django

**Steps:**
1. Push to GitHub
2. Connect Railway to GitHub
3. Add PostgreSQL
4. Set environment variables
5. Deploy!

## 📚 Additional Resources

- **Railway Docs**: https://docs.railway.app
- **Render Docs**: https://render.com/docs
- **Vercel Docs**: https://vercel.com/docs
- **Django Deployment**: https://docs.djangoproject.com/en/5.1/howto/deployment/

## 🆘 Troubleshooting

**Static files not loading:**
- Run `python manage.py collectstatic`
- Check `STATIC_ROOT` and `STATIC_URL`
- Add `whitenoise` middleware

**Database errors:**
- Check `DATABASE_URL` is set
- Run migrations: `python manage.py migrate`
- Check PostgreSQL connection

**CORS errors:**
- Add frontend URL to `CORS_ALLOWED_ORIGINS`
- Check protocol (http vs https)
- Verify backend URL in frontend

**Build fails:**
- Check Node version (16+)
- Check Python version (3.8+)
- Verify all dependencies in requirements.txt

## 🎉 Success!

Once deployed, you'll have:
- ✅ Live backend API
- ✅ Live frontend app
- ✅ PostgreSQL database
- ✅ Auto-deploy on push
- ✅ HTTPS enabled
- ✅ Custom domain (optional)

**Your Job Tracker is now live!** 🚀
