# Signup API

The signup API uses FastAPI, SQLAlchemy, and MySQL. Passwords are stored as Argon2 hashes.

## Setup

1. Create the database with `mysql -u root -p < backend/schema.sql`.
2. Copy `.env.example` to `.env` and set `DATABASE_URL` to your MySQL credentials.
3. Install dependencies with `pip install -r requirements.txt`.
4. Start the API from the repository root:

   ```powershell
   uvicorn app.main:app --app-dir backend --reload
   ```

5. Start the Vite app with `npm run dev`. The Vite development server proxies `/api`
   requests to `http://127.0.0.1:8000`.

The signup endpoint is `POST /api/signup`; interactive API documentation is available at
`http://127.0.0.1:8000/docs`.
