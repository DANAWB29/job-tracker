# 🧪 Test Authentication - Step by Step

## What I've Done

1. ✅ Added console.log statements to Login and Signup components
2. ✅ Tested backend API - **IT WORKS!** (Status 201 - user created)
3. ✅ Added better error messages

## What You Need to Do Now

### Step 1: Open Browser Console

1. Go to http://localhost:5173
2. Press **F12** (or right-click → Inspect)
3. Click the **Console** tab
4. Keep it open

### Step 2: Try to Sign Up

1. Click "Sign up" link
2. Fill in the form:
   - Username: `testuser`
   - Email: (leave blank or add email)
   - Password: `password123`
   - Confirm Password: `password123`
3. Click "Sign Up"

### Step 3: Watch the Console

You should see messages like:
```
Form submitted
Sending registration request...
```

Then either:
- ✅ `Registration successful: {message: "User created successfully"}`
- ❌ `Registration error: [error details]`

### Step 4: Tell Me What You See

**If you see errors in the console, they will tell us exactly what's wrong:**

- `Network Error` → Backend not running
- `404` → Wrong URL
- `CORS error` → CORS issue
- `Failed to fetch` → Can't reach backend

## Quick Tests

### Test A: Is Backend Running?

Open this in your browser: http://127.0.0.1:8000/api/

**Expected:** Should see something (API page or error page)
**If you see:** "This site can't be reached" → Backend not running

### Test B: Can Backend Create Users?

Run this in PowerShell:
```powershell
Invoke-WebRequest -Uri "http://127.0.0.1:8000/api/register/" -Method POST -Headers @{"Content-Type"="application/json"} -Body '{"username":"powershelltest","password":"testpass123"}'
```

**Expected:** `StatusCode: 201` and `{"message":"User created successfully"}`

### Test C: Can You Login with That User?

Run this in PowerShell:
```powershell
Invoke-WebRequest -Uri "http://127.0.0.1:8000/api/token/" -Method POST -Headers @{"Content-Type"="application/json"} -Body '{"username":"powershelltest","password":"testpass123"}'
```

**Expected:** `StatusCode: 200` and JWT tokens

## What to Check

### ✅ Backend Running?
```bash
cd backend
python manage.py runserver
```
Should show: `Starting development server at http://127.0.0.1:8000/`

### ✅ Frontend Running?
```bash
cd frontend
npm run dev
```
Should show: `Local: http://localhost:5173/`

### ✅ Both Terminals Open?
You need TWO terminals running at the same time!

## Most Likely Issues

### 1. Backend Not Running
**Symptom:** Console shows "Network Error" or "Failed to fetch"
**Fix:** Start backend with `python manage.py runserver`

### 2. Frontend Not Updated
**Symptom:** No console.log messages appear
**Fix:** 
- Stop frontend (Ctrl+C)
- Run `npm run dev` again
- Hard refresh browser (Ctrl+Shift+R)

### 3. Browser Cache
**Symptom:** Old code still running
**Fix:**
- Press Ctrl+Shift+R (hard refresh)
- Or clear cache (Ctrl+Shift+Delete)

## Expected Console Output

### When Signing Up:
```
Form submitted
Sending registration request...
Registration successful: {message: "User created successfully"}
```

### When Logging In:
```
Login form submitted
Attempting login for user: testuser
Login successful, navigating to /jobs
```

## If Nothing Appears in Console

This means the form isn't submitting at all. Possible causes:

1. **JavaScript error** - Check console for red errors
2. **Form validation failing** - Make sure all required fields are filled
3. **Old code cached** - Hard refresh (Ctrl+Shift+R)

## Next Steps

1. **Open browser console** (F12)
2. **Try to sign up**
3. **Look at console messages**
4. **Tell me what you see**

The console.log messages will tell us exactly where it's failing!

---

**Remember:** The backend API works perfectly (I tested it). The issue is likely:
- Frontend not connecting to backend
- Browser cache
- Or JavaScript error

The console will tell us which one! 🔍
