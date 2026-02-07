# 🚀 START HERE: Push to GitHub & Deploy

## Quick 5-Minute Setup

### Step 1: Push to GitHub (2 minutes)

Open terminal in your project root:

```bash
# Initialize git
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: Modern Job Tracker"

# Create repository on GitHub
# Go to: https://github.com/new
# Name: job-tracker
# Click "Create repository"

# Connect and push (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/job-tracker.git
git branch -M main
git push -u origin main
```

✅ **Done! Your code is on GitHub**

### Step 2: Deploy to Railway (3 minutes)

**Backend:**

1. Go to https://railway.app
2. Sign up with GitHub
3. "New Project" → "Deploy from GitHub repo"
4. Select `job-tracker`
5. Click "Add Database" → "PostgreSQL"
6. Click on your service → "Variables" → Add:
   ```
   SECRET_KEY=django-insecure-CHANGE-THIS-NOW
   DEBUG=False
   ALLOWED_HOSTS=.railway.app
   ```
7. Generate secret key:
   ```bash
   python -c "from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())"
   ```
   Copy output and replace `SECRET_KEY` value

8. Railway will auto-deploy!

**Frontend:**

1. In Railway, click "New" → "GitHub Repo"
2. Select same `job-tracker` repository
3. Settings:
   - Root Directory: `frontend`
   - Build Command: `npm install && npm run build`
   - Start Command: `npm run preview`
4. Variables → Add:
   ```
   VITE_API_URL=https://your-backend-url.railway.app/api
   ```
   (Get backend URL from Railway dashboard)

5. Deploy!

✅ **Done! Your app is live!**

## 🎉 That's It!

Your Job Tracker is now:
- ✅ On GitHub
- ✅ Deployed and live
- ✅ Using PostgreSQL
- ✅ Auto-deploys on push

**Access your app:**
- Frontend: `https://your-app.railway.app`
- Backend: `https://your-backend.railway.app/api/`

## 📝 After Deployment

1. **Run migrations** (in Railway dashboard):
   - Click your backend service
   - Go to "Settings" → "Deploy"
   - Or use Railway CLI

2. **Create superuser** (optional):
   ```bash
   railway run python manage.py createsuperuser
   ```

3. **Test your app**:
   - Go to your frontend URL
   - Sign up for an account
   - Add a job
   - Test edit feature
   - Check analytics

## 🔧 Update CORS

After deploying, update backend environment variables:

```
CORS_ALLOWED_ORIGINS=https://your-frontend-url.railway.app
```

## 📚 Need More Help?

- **Detailed GitHub guide**: See `PUSH_TO_GITHUB.md`
- **All deployment options**: See `DEPLOYMENT_GUIDE.md`
- **Railway specific**: See `GITHUB_SETUP.md`

## 🆘 Troubleshooting

**Backend not starting:**
- Check logs in Railway dashboard
- Verify `SECRET_KEY` is set
- Check `requirements.txt` has all packages

**Frontend can't connect:**
- Verify `VITE_API_URL` points to backend
- Check CORS settings
- Look at browser console (F12)

**Database errors:**
- Make sure PostgreSQL is added
- Check `DATABASE_URL` is set
- Run migrations

## 🎊 Success!

You now have a **live, production-ready Job Tracker**!

Share it:
- Add to your resume/portfolio
- Share with friends
- Post on LinkedIn
- Show to potential employers

**Congratulations!** 🚀
