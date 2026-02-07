# 💼 Job Tracker

A modern, full-featured job application tracker built with React and Django. Track your job search journey from application to offer with a beautiful, animated interface.

![Job Tracker](https://img.shields.io/badge/React-19-blue) ![Django](https://img.shields.io/badge/Django-5.1-green) ![License](https://img.shields.io/badge/license-MIT-blue)

## ✨ Features

### 🎨 Modern UI
- **Gradient sidebar navigation** with collapsible menu
- **Animated stat cards** with real-time updates
- **Beautiful gradients** and smooth transitions
- **Responsive design** for all devices
- **Dark/light theme** support

### 📊 Dashboard
- **Statistics overview** (Total, Applied, Interview, Offer, Rejected)
- **Search functionality** by title or company
- **Filter by status** with one click
- **Visual progress tracking**
- **Empty states** with helpful prompts

### 📈 Analytics
- **Success rate** calculations
- **Interview rate** tracking
- **Monthly trends** with bar charts
- **Company breakdown**
- **Progress bars** for each status

### ✏️ Job Management
- **Add new jobs** with detailed form
- **Edit existing jobs** with modal
- **Update status** as you progress
- **Add notes** for interviews and feedback
- **Delete jobs** with confirmation

### 🔐 Authentication
- **Sign up** with username and password
- **Secure login** with JWT tokens
- **User isolation** (each user sees only their jobs)
- **Token refresh** for seamless experience

## 🚀 Quick Start

### Prerequisites
- Python 3.8+
- Node.js 16+
- Git

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/YOUR_USERNAME/job-tracker.git
cd job-tracker
```

2. **Backend Setup**
```bash
cd backend
python -m venv venv
venv\Scripts\activate  # Windows
# source venv/bin/activate  # Mac/Linux
pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

3. **Frontend Setup** (new terminal)
```bash
cd frontend
npm install
npm run dev
```

4. **Open your browser**
- Frontend: http://localhost:5173
- Backend API: http://127.0.0.1:8000/api/

## 📸 Screenshots

### Dashboard
Beautiful gradient stat cards with real-time updates and filtering.

### Analytics
Comprehensive insights with charts, progress bars, and statistics.

### Edit Modal
Update job status, add interview notes, and track your progress.

## 🛠️ Tech Stack

### Frontend
- **React 19** - UI library
- **React Router** - Navigation
- **Axios** - API calls
- **Vite** - Build tool
- **CSS3** - Styling with gradients and animations

### Backend
- **Django 5.1** - Web framework
- **Django REST Framework** - API
- **Simple JWT** - Authentication
- **SQLite** (dev) / **PostgreSQL** (production)
- **CORS Headers** - Cross-origin requests

## 📁 Project Structure

```
job-tracker/
├── backend/
│   ├── backend/          # Django settings
│   ├── jobs/             # Jobs app (models, views, serializers)
│   ├── manage.py
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── api/          # API client
│   │   ├── auth/         # Authentication
│   │   ├── components/   # React components
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## 🎯 Features in Detail

### Dashboard
- View all job applications
- Filter by status (Applied, Interview, Offer, Rejected)
- Search by job title or company
- Click stat cards to filter
- Animated card entries

### Analytics
- Success rate (offers/total)
- Interview rate
- Monthly application trends
- Company breakdown
- Visual progress bars

### Job Management
- Add new applications
- Edit existing jobs
- Update status as you progress
- Add interview notes
- Delete unwanted jobs

### Authentication
- Secure sign up
- JWT-based login
- Token auto-refresh
- Protected routes
- User-specific data

## 🚀 Deployment

See [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) for detailed deployment instructions.

### Quick Deploy Options:

**Railway (Recommended)**
- Full-stack deployment
- Free PostgreSQL
- Auto-deploy on push

**Render**
- Free tier available
- Easy setup
- PostgreSQL included

**Vercel + Railway**
- Fast frontend (Vercel)
- Backend on Railway
- Best performance

## 🔧 Configuration

### Environment Variables

**Backend (.env)**
```
SECRET_KEY=your-secret-key
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1
CORS_ALLOWED_ORIGINS=http://localhost:5173
```

**Frontend (.env)**
```
VITE_API_URL=http://localhost:8000/api
```

## 📝 API Endpoints

- `POST /api/register/` - Create account
- `POST /api/token/` - Login
- `POST /api/token/refresh/` - Refresh token
- `GET /api/jobs/` - List jobs
- `POST /api/jobs/` - Create job
- `GET /api/jobs/{id}/` - Get job
- `PUT /api/jobs/{id}/` - Update job
- `DELETE /api/jobs/{id}/` - Delete job

## 🎨 Design Features

- **Gradient backgrounds** (purple to pink)
- **Smooth animations** (fade-in, slide-in, pulse)
- **Hover effects** with lift and shadow
- **Rounded corners** (12px-20px)
- **Color-coded statuses**
- **Emoji icons** for visual interest
- **Responsive layout**

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with React and Django
- Inspired by modern job search needs
- Designed for simplicity and effectiveness

## 📧 Contact

Your Name - [@yourtwitter](https://twitter.com/yourtwitter)

Project Link: [https://github.com/YOUR_USERNAME/job-tracker](https://github.com/YOUR_USERNAME/job-tracker)

## 🎉 Features Roadmap

- [ ] Email notifications
- [ ] Calendar integration
- [ ] Resume upload
- [ ] Company research notes
- [ ] Salary tracking
- [ ] Interview preparation
- [ ] Export to PDF/CSV
- [ ] Mobile app
- [ ] Dark mode toggle
- [ ] Multi-language support

---

**Made with ❤️ for job seekers everywhere**
