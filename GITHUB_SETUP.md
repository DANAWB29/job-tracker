# 🚀 GitHub Setup & Deployment

## Step-by-Step Guide

### 1️⃣ Initialize Git Repository

Open terminal in your project root and run:

```bash
git init
git add .
git commit -m "Initial commit: Modern Job Tracker with React and Django"
```

### 2️⃣ Create GitHub Repository

1. Go to https://github.com/new
2. Fill in:
   - **Repository name**: `job-tracker`
   - **Description**: "Modern job application tracker with React, Django, and beautiful UI"
   - **Visibility**: Public (or Private if you prefer)
   - **DON'T** check "Initialize with README" (we already have files)
3. Click **"Create repository"**

### 3️⃣ Connect and Push

Copy the commands from GitHub (they'll look like this):

```bash
git remote add origin https://github.com/YOUR_USERNAME/job-tracker.git
git branch -M main
git push -u origin main
```

**Replace `YOUR_USERNAME` with your actual GitHub username!**

### 4️⃣ Verify Upload

1. Refresh your GitHub repository page
2. You should see all your files
3. Check that `.gitignore` is working (no `node_modules/`, `venv/`, `db.sqlite3`)

## 🌐 Deploy to Railway (Easiest)

### Backend Deployment

1. **Go to Railway**: https://railway.app
2. **Sign up** with GitHub
3. **New Project** → "Deploy from GitHub repo"
4. **Select** your `job-tracker` repository
5. **Add Database**:
   - Click "New" → "Database" → "PostgreSQL"
   - Railway automatically provides `DATABASE_URL`

6. **Add Environment Variables**:
   Click on your service → "Variables" → Add:
   ```
   SECRET_KEY=django-insecure-CHANGE-THIS-TO-RANDOM-STRING
   DEBUG=False
   ALLOWED_HOSTS=.railway.app
   CORS_ALLOWED_ORIGINS=https://your-frontend-url.railway.app
   ```

7. **Generate Secret Key**:
   Run this in your terminal:
   ```bash
   python -c "from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())"
   ```
   Copy the output and use it as `SECRET_KEY`

8. **Update Files for Production**:

   Create `backend/Procfile`:
   ```
   web: gunicorn backend.wsgi --log-file -
   ```

   Update `backend/requirements.txt` (add these lines):
   ```
   dj-database-url==2.1.0
   psycopg2-binary==2.9.9
   gunicorn==21.2.0
   whitenoise==6.6.0
   ```

   Update `backend/backend/settings.py` (add at top):
   ```python
   import dj_database_url
   import os
   ```

   Update database config in `settings.py`:
   ```python
   DATABASES = {
       'default': dj_database_url.config(
           default='sqlite:///db.sqlite3',
           conn_max_age=600
       )
   }
   ```

   Add whitenoise to middleware (after SecurityMiddleware):
   ```python
   MIDDLEWARE = [
       'django.middleware.security.SecurityMiddleware',
       'whitenoise.middleware.WhiteNoiseMiddleware',  # Add this
       # ... rest of middleware
   ]
   ```

9. **Commit and Push**:
   ```bash
   git add .
   git commit -m "Add production configuration"
   git push
   ```

10. **Railway auto-deploys!** Check logs for any errors.

11. **Run Migrations**:
    In Railway dashboard → your service → "Settings" → "Deploy"
    Or use Railway CLI:
    ```bash
    railway run python manage.py migrate
    railway run python manage.py createsuperuser
    ```

### Frontend Deployment

1. **New Service** in Railway
2. **Deploy from GitHub** → Select same repository
3. **Settings**:
   - Root Directory: `frontend`
   - Build Command: `npm install && npm run build`
   - Start Command: `npm run preview`

4. **Environment Variables**:
   ```
   VITE_API_URL=https://your-backend-url.railway.app/api
   ```
   (Get backend URL from Railway dashboard)

5. **Deploy!** Railway will build and deploy.

## 🎯 Alternative: Render (Free Tier)

### Backend on Render

1. Go to https://render.com
2. **New** → "Web Service"
3. Connect GitHub repository
4. Configure:
   - **Name**: `job-tracker-backend`
   - **Environment**: Python 3
   - **Build Command**: `pip install -r backend/requirements.txt`
   - **Start Command**: `cd backend && gunicorn backend.wsgi:application`
5. Add PostgreSQL database (free tier)
6. Set environment variables (same as Railway)

### Frontend on Render

1. **New** → "Static Site"
2. Connect repository
3. Configure:
   - **Build Command**: `cd frontend && npm install && npm run build`
   - **Publish Directory**: `frontend/dist`
4. Set `VITE_API_URL` environment variable

## ✅ Deployment Checklist

Before deploying:

- [ ] Push code to GitHub
- [ ] Update `requirements.txt` with production packages
- [ ] Create `Procfile`
- [ ] Update `settings.py` for production
- [ ] Generate new `SECRET_KEY`
- [ ] Set `DEBUG=False`
- [ ] Configure `ALLOWED_HOSTS`
- [ ] Set up PostgreSQL
- [ ] Configure CORS
- [ ] Test locally with production settings

After deploying:

- [ ] Run migrations
- [ ] Create superuser
- [ ] Test sign up
- [ ] Test login
- [ ] Test adding jobs
- [ ] Test editing jobs
- [ ] Test analytics page
- [ ] Check all API endpoints

## 🆘 Common Issues

**"Application failed to respond"**
- Check logs in Railway/Render dashboard
- Verify `Procfile` is correct
- Check `requirements.txt` has all packages

**"Database connection failed"**
- Verify `DATABASE_URL` is set
- Check PostgreSQL is running
- Run migrations

**"CORS error"**
- Add frontend URL to `CORS_ALLOWED_ORIGINS`
- Include protocol (https://)
- No trailing slash

**"Static files not loading"**
- Run `python manage.py collectstatic`
- Check `STATIC_ROOT` is set
- Verify whitenoise is in middleware

## 🎉 Success!

Once deployed, you'll have:
- ✅ Live backend API with PostgreSQL
- ✅ Live frontend with your custom domain
- ✅ Auto-deploy on every push
- ✅ HTTPS enabled
- ✅ Environment variables secured

**Your Job Tracker is now live for the world!** 🚀

Share your link:
- Frontend: `https://your-app.railway.app`
- Backend API: `https://your-backend.railway.app/api/`

## 📝 Next Steps

1. **Custom Domain** (optional):
   - Railway: Settings → Domains → Add custom domain
   - Update `ALLOWED_HOSTS` and `CORS_ALLOWED_ORIGINS`

2. **Monitoring**:
   - Check Railway/Render logs regularly
   - Set up error notifications

3. **Backups**:
   - Railway/Render handle database backups
   - Export data periodically

4. **Updates**:
   - Push to GitHub
   - Railway/Render auto-deploy
   - Check logs for errors

**Congratulations on deploying your Job Tracker!** 🎊
