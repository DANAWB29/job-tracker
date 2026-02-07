# Frontend Setup Instructions

## Initial Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Open browser:**
   Navigate to http://localhost:5173

## Environment Variables

Create a `.env` file in the frontend directory (optional for development):

```env
VITE_API_URL=http://localhost:8000/api
```

If not set, the app will use `/api` as the default, which works with the Vite proxy.

## Available Scripts

- **`npm run dev`** - Start development server with hot reload
- **`npm run build`** - Build for production
- **`npm run preview`** - Preview production build locally
- **`npm run lint`** - Run ESLint

## Project Structure

```
src/
├── api/
│   └── axios.js          # API client configuration
├── auth/
│   └── authService.js    # Authentication utilities
├── components/
│   ├── Login.jsx         # Login page
│   ├── JobsList.jsx      # Jobs list with stats
│   └── JobForm.jsx       # Add job form
├── App.jsx               # Main app with routing
├── App.css               # Component styles
├── index.css             # Global styles
└── main.jsx              # Entry point
```

## Features

- **Authentication:** JWT-based login with token refresh
- **Dashboard:** View all job applications with statistics
- **Filtering:** Filter jobs by status (Applied, Interview, Offer, Rejected)
- **Add Jobs:** Form to add new job applications
- **Responsive:** Works on mobile and desktop

## Styling

The app uses a minimal, modern design with:
- CSS custom properties for theming
- Clean card-based layout
- Status badges with color coding
- Smooth transitions and hover effects

## Development Tips

1. **Backend must be running:** Ensure Django backend is running on port 8000
2. **Login credentials:** Use the superuser credentials you created in Django
3. **Hot reload:** Changes to React components will auto-reload
4. **API errors:** Check browser console and Network tab for debugging

## Building for Production

```bash
npm run build
```

This creates an optimized build in the `dist/` directory.

## Troubleshooting

- **API connection errors:** Ensure backend is running on http://localhost:8000
- **Login fails:** Verify credentials in Django admin
- **CORS errors:** Check backend CORS settings include http://localhost:5173
- **Port in use:** Kill the process or change port in vite.config.js
