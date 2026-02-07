# Setup Checklist

Use this checklist to ensure everything is set up correctly.

## ✅ Prerequisites

- [ ] Python 3.8 or higher installed
  - Check: `python --version`
- [ ] Node.js 16 or higher installed
  - Check: `node --version`
- [ ] npm installed
  - Check: `npm --version`
- [ ] Git installed (optional)
  - Check: `git --version`

## ✅ Backend Setup

### 1. Navigate to Backend
- [ ] Open terminal/command prompt
- [ ] Navigate to backend directory: `cd backend`

### 2. Create Virtual Environment
- [ ] Run: `python -m venv venv`
- [ ] Activate (Windows): `venv\Scripts\activate`
- [ ] Activate (Mac/Linux): `source venv/bin/activate`
- [ ] Verify: You should see `(venv)` in your terminal prompt

### 3. Install Dependencies
- [ ] Run: `pip install -r requirements.txt`
- [ ] Wait for installation to complete
- [ ] Verify: No error messages

### 4. Database Setup
- [ ] Run: `python manage.py makemigrations`
- [ ] Run: `python manage.py migrate`
- [ ] Verify: You should see "OK" messages

### 5. Create Superuser
- [ ] Run: `python manage.py createsuperuser`
- [ ] Enter username (e.g., admin)
- [ ] Enter email (optional, can press Enter to skip)
- [ ] Enter password (won't show on screen)
- [ ] Confirm password
- [ ] Verify: "Superuser created successfully"

### 6. Test Backend
- [ ] Run: `python manage.py runserver`
- [ ] Open browser to: http://127.0.0.1:8000
- [ ] Verify: You see "Job Tracker API" page
- [ ] Try admin: http://127.0.0.1:8000/admin
- [ ] Login with superuser credentials
- [ ] Verify: You can access Django admin

## ✅ Frontend Setup

### 1. Navigate to Frontend
- [ ] Open NEW terminal/command prompt
- [ ] Navigate to frontend directory: `cd frontend`

### 2. Install Dependencies
- [ ] Run: `npm install`
- [ ] Wait for installation (may take 1-2 minutes)
- [ ] Verify: No error messages

### 3. Test Frontend
- [ ] Run: `npm run dev`
- [ ] Verify: You see "Local: http://localhost:5173"
- [ ] Open browser to: http://localhost:5173
- [ ] Verify: You see the login page

## ✅ Application Testing

### 1. Login
- [ ] Enter your superuser username
- [ ] Enter your superuser password
- [ ] Click "Sign in"
- [ ] Verify: You're redirected to the jobs list

### 2. Add Job
- [ ] Click "+ Add Job" button
- [ ] Fill in job title (e.g., "Software Engineer")
- [ ] Fill in company (e.g., "Google")
- [ ] Select status (default is "Applied")
- [ ] Select or keep today's date
- [ ] Add notes (optional)
- [ ] Click "Save Application"
- [ ] Verify: Redirected to jobs list with your new job

### 3. View Dashboard
- [ ] Verify: Statistics cards show correct counts
- [ ] Verify: Your job appears in the list
- [ ] Verify: Status badge shows correct color
- [ ] Verify: Date is formatted correctly

### 4. Filter Jobs
- [ ] Click on "Applied" statistics card
- [ ] Verify: Only "Applied" jobs show
- [ ] Click on "Total" card
- [ ] Verify: All jobs show again

### 5. Logout
- [ ] Click "Logout" button
- [ ] Verify: Redirected to login page
- [ ] Try to access http://localhost:5173/jobs
- [ ] Verify: Redirected back to login

## ✅ Common Issues & Solutions

### Backend Issues

**"ModuleNotFoundError: No module named 'django'"**
- [ ] Solution: Activate virtual environment
- [ ] Run: `venv\Scripts\activate` (Windows) or `source venv/bin/activate` (Mac/Linux)
- [ ] Run: `pip install -r requirements.txt`

**"Port 8000 is already in use"**
- [ ] Solution: Kill the process or use different port
- [ ] Run: `python manage.py runserver 8001`

**"No such table: jobs_job"**
- [ ] Solution: Run migrations
- [ ] Run: `python manage.py migrate`

**"UNIQUE constraint failed: auth_user.username"**
- [ ] Solution: Username already exists
- [ ] Use different username or delete db.sqlite3 and start over

### Frontend Issues

**"npm: command not found"**
- [ ] Solution: Install Node.js from https://nodejs.org

**"Cannot find module 'react'"**
- [ ] Solution: Install dependencies
- [ ] Delete `node_modules` folder
- [ ] Run: `npm install`

**"Failed to fetch" or "Network Error"**
- [ ] Solution: Backend not running
- [ ] Ensure backend is running on port 8000
- [ ] Check: http://127.0.0.1:8000

**"CORS error"**
- [ ] Solution: Check CORS settings
- [ ] Verify frontend is on http://localhost:5173
- [ ] Verify backend settings.py has correct CORS_ALLOWED_ORIGINS

### Login Issues

**"Login failed"**
- [ ] Verify: Backend is running
- [ ] Verify: Superuser was created successfully
- [ ] Try: Create new superuser with `python manage.py createsuperuser`
- [ ] Check: Browser console (F12) for error messages

**"401 Unauthorized"**
- [ ] Solution: Token expired or invalid
- [ ] Logout and login again
- [ ] Clear browser localStorage (F12 > Application > Local Storage)

## ✅ File Structure Verification

Your project should look like this:

```
Job-tracker/
├── backend/
│   ├── backend/
│   │   ├── __init__.py
│   │   ├── settings.py
│   │   ├── urls.py
│   │   └── wsgi.py
│   ├── jobs/
│   │   ├── migrations/
│   │   ├── __init__.py
│   │   ├── admin.py
│   │   ├── models.py
│   │   ├── serializers.py
│   │   ├── urls.py
│   │   └── views.py
│   ├── venv/                    (created by you)
│   ├── db.sqlite3               (created after migrations)
│   ├── manage.py
│   └── requirements.txt
├── frontend/
│   ├── node_modules/            (created by npm install)
│   ├── src/
│   │   ├── api/
│   │   ├── auth/
│   │   ├── components/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── .gitignore
├── README.md
├── QUICKSTART.md
└── vercel.json
```

## ✅ Next Steps

After successful setup:

- [ ] Read `FEATURES.md` to understand all features
- [ ] Read `DEPLOYMENT.md` for production deployment
- [ ] Customize colors in `frontend/src/index.css`
- [ ] Add more job applications to test
- [ ] Explore Django admin at http://127.0.0.1:8000/admin

## ✅ Development Workflow

Daily development:

1. **Start Backend**:
   ```bash
   cd backend
   venv\Scripts\activate
   python manage.py runserver
   ```

2. **Start Frontend** (new terminal):
   ```bash
   cd frontend
   npm run dev
   ```

3. **Make Changes**:
   - Edit files in `frontend/src/` for frontend changes
   - Edit files in `backend/jobs/` for backend changes
   - Changes auto-reload in development

4. **Stop Servers**:
   - Press `Ctrl+C` in each terminal

## ✅ Getting Help

If you're stuck:

1. [ ] Check error messages carefully
2. [ ] Review this checklist
3. [ ] Check `backend/setup_instructions.md`
4. [ ] Check `frontend/setup_instructions.md`
5. [ ] Look at browser console (F12)
6. [ ] Check backend terminal for Django errors
7. [ ] Review `QUICKSTART.md`

## ✅ Success Indicators

You know everything is working when:

- [ ] Backend runs without errors on port 8000
- [ ] Frontend runs without errors on port 5173
- [ ] You can login with superuser credentials
- [ ] You can add a new job application
- [ ] Statistics update correctly
- [ ] Filtering works by clicking status cards
- [ ] Logout redirects to login page
- [ ] No errors in browser console (F12)

## 🎉 Congratulations!

If all checkboxes are checked, your Job Tracker is ready to use!

Start tracking your job applications and good luck with your job search! 🚀
