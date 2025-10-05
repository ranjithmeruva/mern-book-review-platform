This package contains a ready-to-run MERN stack project with bonus features:

- Search & filter on book list
- Sorting (year, rating)
- Rating distribution chart (Recharts)
- Profile page (my books & reviews)
- Dark/Light mode toggle

## Setup

### Backend

1. cd backend
2. copy `.env.example` to `.env` and add MONGO_URI and JWT_SECRET
3. npm install
4. npm run dev

### Frontend

1. cd frontend
2. npm install
3. set `VITE_API_URL` in `.env` if needed (e.g., `VITE_API_URL=http://localhost:5000/api`)
4. npm run dev
