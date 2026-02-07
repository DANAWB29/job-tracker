# 🎯 How to Use Your Job Tracker

## 🚀 Quick Start

### Step 1: Start the Servers

**Terminal 1 - Backend:**
```bash
cd backend
python manage.py runserver
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

### Step 2: Create Your Account

1. Open http://localhost:5173 in your browser
2. You'll see the **Sign In** page
3. Click **"Sign up"** link at the bottom
4. Fill in the registration form:
   - **Username**: Choose a unique username (e.g., "john_doe")
   - **Email**: Optional (you can skip this)
   - **Password**: At least 8 characters (e.g., "mypassword123")
   - **Confirm Password**: Re-enter your password
5. Click **"Sign Up"**
6. You'll see a success message and be redirected to login

### Step 3: Sign In

1. Enter your username and password
2. Click **"Sign In"**
3. You're now in your dashboard!

### Step 4: Add Your First Job

1. Click **"+ Add Job"** button
2. Fill in the form:
   - **Job Title**: e.g., "Software Engineer"
   - **Company**: e.g., "Google"
   - **Status**: Choose from Applied, Interview, Offer, or Rejected
   - **Applied Date**: Select the date you applied
   - **Notes**: Optional notes about the application
3. Click **"Save Application"**
4. You'll see your job in the dashboard!

### Step 5: Track Your Applications

- **View Statistics**: See total applications and breakdown by status
- **Filter Jobs**: Click on any status card to filter
- **Add More Jobs**: Keep adding as you apply
- **Logout**: Click "Logout" when done

## 📱 Features Walkthrough

### Sign Up Page
```
┌─────────────────────────────────┐
│     Create Account              │
│                                 │
│  Username *                     │
│  [________________]             │
│                                 │
│  Email                          │
│  [________________]             │
│                                 │
│  Password *                     │
│  [________________]             │
│                                 │
│  Confirm Password *             │
│  [________________]             │
│                                 │
│  [    Sign Up    ]              │
│                                 │
│  Already have an account?       │
│  Sign in                        │
└─────────────────────────────────┘
```

### Sign In Page
```
┌─────────────────────────────────┐
│     Welcome Back                │
│                                 │
│  Username                       │
│  [________________]             │
│                                 │
│  Password                       │
│  [________________]             │
│                                 │
│  [    Sign In    ]              │
│                                 │
│  Don't have an account?         │
│  Sign up                        │
└─────────────────────────────────┘
```

### Dashboard
```
┌──────────────────────────────────────────┐
│  Job Applications    [+ Add Job] [Logout]│
├──────────────────────────────────────────┤
│  [12]  [5]    [3]      [2]      [2]      │
│  Total Applied Interview Offer  Rejected │
│                                          │
│  ┌────────────────────────────────────┐ │
│  │ Software Engineer      [Applied]   │ │
│  │ Google                             │ │
│  │ 📅 Feb 7, 2026                     │ │
│  └────────────────────────────────────┘ │
└──────────────────────────────────────────┘
```

## 🔐 Security Features

✅ **Passwords are hashed** - Never stored in plain text
✅ **JWT authentication** - Secure token-based auth
✅ **User isolation** - You only see your own jobs
✅ **Protected routes** - Can't access jobs without login
✅ **Token refresh** - Automatic session management

## 💡 Tips

1. **Use a strong password**: At least 8 characters
2. **Remember your username**: You'll need it to log in
3. **Email is optional**: But useful for password recovery (future feature)
4. **Add notes**: Keep track of important details about each application
5. **Update status**: Change status as you progress through interviews

## 🎯 Common Workflows

### Daily Job Search Routine:
1. Sign in to your account
2. Add new applications as you apply
3. Update status of existing applications
4. Review your statistics
5. Logout when done

### Interview Tracking:
1. Filter by "Interview" status
2. Review upcoming interviews
3. Update to "Offer" or "Rejected" after results
4. Add notes about interview experience

### Success Tracking:
1. Click on "Offer" card
2. See all your offers
3. Compare and make decisions
4. Celebrate your success! 🎉

## ❓ Troubleshooting

**"Username already exists"**
- Choose a different username
- Usernames must be unique

**"Passwords do not match"**
- Make sure both password fields are identical
- Check for typos

**"Password must be at least 8 characters"**
- Use a longer password
- Example: "mypassword123"

**"Invalid username or password"**
- Check your username spelling
- Check your password
- Make sure you've created an account first

**Can't access jobs page**
- Make sure you're logged in
- Try logging out and back in
- Clear browser cache if needed

## 🎉 You're All Set!

Your job tracker is now fully functional with:
- ✅ User registration
- ✅ Secure login
- ✅ Database storage
- ✅ Personal job tracking
- ✅ Statistics dashboard
- ✅ Status filtering

Start tracking your job applications and land your dream job! 🚀

---

**Need help?** Check `AUTHENTICATION_ADDED.md` for technical details.
