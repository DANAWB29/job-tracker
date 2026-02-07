# 🔧 Troubleshooting Authentication Issues

## Issue: Login/Signup Forms Not Working

If clicking the buttons does nothing and shows no errors, follow these steps:

### Step 1: Check Browser Console

1. Open your browser (http://localhost:5173)
2. Press **F12** to open Developer Tools
3. Click on the **Console** tab
4. Try to sign up or log in
5. Look for any error messages in red

**Common errors you might see:**
- `Network Error` - Backend not running
- `404 Not Found` - Wrong API endpoint
- `CORS error` - CORS not configured properly
- `Failed to fetch` - Backend not accessible

### Step 2: Verify Backend is Running

1. Check your backend terminal
2. Should see: `Starting development server at http://127.0.0.1:8000/`
3. If not running, start it:
   ```bash
   cd backend
   python manage.py runserver
   ```

4. Test the API directly in browser:
   - Go to: http://127.0.0.1:8000/api/
   - Should see API root or error page (not "can't connect")

### Step 3: Verify Frontend is Running

1. Check your frontend terminal
2. Should see: `Local: http://localhost:5173/`
3. If not running, start it:
   ```bash
   cd frontend
   npm run dev
   ```

### Step 4: Test API Endpoints Directly

**Test Registration:**
```powershell
Invoke-WebRequest -Uri "http://127.0.0.1:8000/api/register/" -Method POST -Headers @{"Content-Type"="application/json"} -Body '{"username":"testuser123","password":"testpass123"}' | Select-Object StatusCode, Content
```

Should return:
```
StatusCode: 201
Content: {"message":"User created successfully"}
```

**Test Login:**
```powershell
Invoke-WebRequest -Uri "http://127.0.0.1:8000/api/token/" -Method POST -Headers @{"Content-Type"="application/json"} -Body '{"username":"testuser123","password":"testpass123"}' | Select-Object StatusCode, Content
```

Should return:
```
StatusCode: 200
Content: {"access":"...","refresh":"..."}
```

### Step 5: Check Network Tab

1. Open Developer Tools (F12)
2. Click **Network** tab
3. Try to sign up
4. Look for the request to `/api/register/`
5. Click on it to see:
   - Request URL
   - Status code
   - Response

### Step 6: Clear Browser Cache

1. Press **Ctrl+Shift+Delete**
2. Select "Cached images and files"
3. Click "Clear data"
4. Refresh the page (F5)

### Step 7: Restart Frontend Dev Server

Sometimes the frontend needs a fresh restart:

1. In frontend terminal, press **Ctrl+C**
2. Run: `npm run dev`
3. Try again

## Common Issues & Solutions

### Issue: "Network Error" in Console

**Cause:** Backend not running or not accessible

**Solution:**
```bash
cd backend
python manage.py runserver
```

### Issue: "404 Not Found" for /api/register/

**Cause:** Backend URL configuration issue

**Solution:** Check `backend/jobs/urls.py` has:
```python
path('register/', UserRegistrationView.as_view()),
```

### Issue: CORS Error

**Cause:** Frontend and backend on different origins

**Solution:** Already configured in `backend/backend/settings.py`:
```python
CORS_ALLOWED_ORIGINS = ['http://localhost:5173']
```

### Issue: Form Submits But Nothing Happens

**Cause:** JavaScript error or async issue

**Solution:**
1. Check browser console for errors
2. Look for console.log messages I added:
   - "Form submitted"
   - "Sending registration request..."
   - "Registration successful"

### Issue: "Invalid username or password"

**Cause:** User doesn't exist or wrong credentials

**Solution:**
1. Make sure you signed up first
2. Check username spelling (case-sensitive)
3. Check password

### Issue: Button Stays in "Loading..." State

**Cause:** Request never completes

**Solution:**
1. Check backend terminal for errors
2. Check browser Network tab
3. Restart both servers

## Debug Mode

I've added console.log statements to both Login and Signup components. When you submit the form, you should see in the console:

**For Signup:**
- "Form submitted"
- "Sending registration request..."
- Either "Registration successful" or error details

**For Login:**
- "Login form submitted"
- "Attempting login for user: [username]"
- Either "Login successful, navigating to /jobs" or error details

## Manual Testing Steps

### Test 1: Create Account via API
```powershell
Invoke-WebRequest -Uri "http://127.0.0.1:8000/api/register/" -Method POST -Headers @{"Content-Type"="application/json"} -Body '{"username":"manualtest","password":"testpass123"}'
```

### Test 2: Login via API
```powershell
Invoke-WebRequest -Uri "http://127.0.0.1:8000/api/token/" -Method POST -Headers @{"Content-Type"="application/json"} -Body '{"username":"manualtest","password":"testpass123"}'
```

### Test 3: Use Frontend
1. Go to http://localhost:5173/signup
2. Fill form with same credentials
3. Should work or show specific error

## Still Not Working?

If you've tried everything above:

1. **Check both terminals** for any error messages
2. **Share the browser console output** - Press F12, copy any errors
3. **Check Network tab** - Look at the failed request details
4. **Try a different browser** - Sometimes browser extensions interfere

## Quick Reset

If everything is broken, try this:

```bash
# Stop both servers (Ctrl+C in each terminal)

# Backend
cd backend
python manage.py runserver

# Frontend (new terminal)
cd frontend
npm run dev
```

Then:
1. Open http://localhost:5173
2. Open Developer Tools (F12)
3. Go to Console tab
4. Try to sign up
5. Watch for console messages

The console.log messages I added will tell you exactly where it's failing!
