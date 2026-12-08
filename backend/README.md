# Signup API

The signup API uses FastAPI, SQLAlchemy, and MySQL. Passwords are stored as Argon2 hashes.

## Setup

1. Create the database with `mysql -u root -p < backend/schema.sql`.
2. Copy `.env.example` to `.env` and set `DATABASE_URL` to your MySQL credentials.
   For a local XAMPP installation with the default empty root password, use:
   `mysql+pymysql://root:@127.0.0.1:3306/vendor_dashboard?charset=utf8mb4`.
3. Generate a signing key and set it as `JWT_SECRET_KEY` in `.env`:

   ```powershell
   python -c "import secrets; print(secrets.token_urlsafe(48))"
   ```

4. Install dependencies with `pip install -r requirements.txt`.
5. Start the API from the repository root:

   ```powershell
   uvicorn app.main:app --app-dir backend --reload
   ```

6. Start the Vite app with `npm run dev`. The Vite development server proxies `/api`
   requests to `http://127.0.0.1:8000`.

The signup and login endpoints are `POST /api/signup` and `POST /api/login`.
Login accepts an email address or mobile number and sets an HttpOnly session cookie.
Interactive API documentation is available at `http://127.0.0.1:8000/docs`.
