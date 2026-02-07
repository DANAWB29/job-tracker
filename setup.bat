@echo off
echo ========================================
echo Job Tracker - Automated Setup
echo ========================================
echo.

echo [1/4] Setting up Backend...
cd backend
python -m venv venv
call venv\Scripts\activate
pip install -r requirements.txt
python manage.py makemigrations
python manage.py migrate
echo.
echo Backend setup complete!
echo.
echo Please create a superuser for admin access:
python manage.py createsuperuser
echo.

cd ..
echo [2/4] Setting up Frontend...
cd frontend
call npm install
echo.
echo Frontend setup complete!
echo.

cd ..
echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo To start the application:
echo.
echo 1. Backend (in one terminal):
echo    cd backend
echo    venv\Scripts\activate
echo    python manage.py runserver
echo.
echo 2. Frontend (in another terminal):
echo    cd frontend
echo    npm run dev
echo.
echo Then open http://localhost:5173 in your browser
echo ========================================
pause
