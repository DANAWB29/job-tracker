# Backend Setup Instructions

## Initial Setup

1. **Create and activate virtual environment:**
   ```bash
   python -m venv venv
   
   # Windows
   venv\Scripts\activate
   
   # Mac/Linux
   source venv/bin/activate
   ```

2. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

3. **Run migrations:**
   ```bash
   python manage.py makemigrations
   python manage.py migrate
   ```

4. **Create superuser:**
   ```bash
   python manage.py createsuperuser
   ```
   
   Enter username, email (optional), and password when prompted.

5. **Run development server:**
   ```bash
   python manage.py runserver
   ```

6. **Access the application:**
   - API: http://127.0.0.1:8000/api/jobs/
   - Admin: http://127.0.0.1:8000/admin/
   - Home: http://127.0.0.1:8000/

## Important Notes

⚠️ **Database Changes**: The Job model now includes a `user` field. If you have existing data, you'll need to:

1. Delete the old database: `del db.sqlite3` (Windows) or `rm db.sqlite3` (Mac/Linux)
2. Delete migrations: `del jobs\migrations\0*.py` (Windows) or `rm jobs/migrations/0*.py` (Mac/Linux)
3. Run migrations again: `python manage.py makemigrations` then `python manage.py migrate`
4. Create a new superuser: `python manage.py createsuperuser`

## Testing the API

1. **Get JWT Token:**
   ```bash
   curl -X POST http://127.0.0.1:8000/api/token/ \
     -H "Content-Type: application/json" \
     -d "{\"username\":\"your_username\",\"password\":\"your_password\"}"
   ```

2. **Create a Job:**
   ```bash
   curl -X POST http://127.0.0.1:8000/api/jobs/ \
     -H "Content-Type: application/json" \
     -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
     -d "{\"title\":\"Software Engineer\",\"company\":\"Google\",\"status\":\"applied\",\"applied_date\":\"2026-02-07\",\"notes\":\"Applied via LinkedIn\"}"
   ```

3. **List Jobs:**
   ```bash
   curl http://127.0.0.1:8000/api/jobs/ \
     -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
   ```

## Common Commands

- **Make migrations:** `python manage.py makemigrations`
- **Apply migrations:** `python manage.py migrate`
- **Create superuser:** `python manage.py createsuperuser`
- **Run server:** `python manage.py runserver`
- **Collect static files:** `python manage.py collectstatic`
- **Django shell:** `python manage.py shell`

## Troubleshooting

- **Port already in use:** Use `python manage.py runserver 8001` to run on a different port
- **Migration errors:** Delete db.sqlite3 and migrations, then recreate them
- **CORS errors:** Check that django-cors-headers is installed and configured in settings.py
