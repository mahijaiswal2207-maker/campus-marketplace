# Campus Marketplace — Setup Guide

## Prerequisites
- Node.js 18+
- MongoDB Atlas account (free)
- Cloudinary account (free)

---

## 1. Backend Setup

```bash
cd server
cp .env.example .env
# Fill in your values in .env
npm install
npm run dev   # runs on http://localhost:5000
```

### Required `.env` values:
| Key | Where to get |
|-----|-------------|
| `MONGO_URI` | MongoDB Atlas → Connect → Drivers |
| `JWT_SECRET` | Any long random string |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary dashboard |
| `CLOUDINARY_API_KEY` | Cloudinary dashboard |
| `CLOUDINARY_API_SECRET` | Cloudinary dashboard |
| `CLIENT_URL` | `http://localhost:5173` (dev) or Vercel URL (prod) |

---

## 2. Frontend Setup

```bash
cd client
cp .env.example .env.local
# Set VITE_API_URL=http://localhost:5000/api (dev)
npm install
npm run dev   # runs on http://localhost:5173
```

---

## 3. Deployment

### Backend → Render
1. Create a new **Web Service** on Render
2. Point to `server/` folder, build command: `npm install`, start command: `npm start`
3. Add all `.env` variables in Render environment settings
4. Set `CLIENT_URL` to your Vercel frontend URL

### Frontend → Vercel
1. Import the repo, set **Root Directory** to `client/`
2. Add environment variable: `VITE_API_URL=https://your-render-service.onrender.com/api`
3. Deploy

---

## Project Structure

```
campus-marketplace/
├── server/
│   ├── config/         # DB + Cloudinary init
│   ├── controllers/    # Business logic
│   ├── middleware/     # JWT auth, multer upload
│   ├── models/         # User, Listing schemas
│   ├── routes/         # auth + listings routes
│   └── server.js
└── client/
    └── src/
        ├── api/        # Axios instance
        ├── components/ # Navbar, ListingCard, CategoryFilter, ImageUploadField, ProtectedRoute
        ├── context/    # AuthContext
        └── pages/      # Home, Login, Signup, ListingDetail, CreateListing, EditListing, MyListings
```

## API Endpoints

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | `/api/auth/signup` | — | Register |
| POST | `/api/auth/login` | — | Login |
| GET | `/api/auth/me` | ✓ | Get current user |
| GET | `/api/listings` | — | Browse (search, filter, paginate) |
| GET | `/api/listings/my` | ✓ | My listings |
| GET | `/api/listings/:id` | — | Single listing |
| POST | `/api/listings` | ✓ | Create listing (multipart) |
| PUT | `/api/listings/:id` | ✓ | Edit listing |
| DELETE | `/api/listings/:id` | ✓ | Delete listing |
| PATCH | `/api/listings/:id/toggle-sold` | ✓ | Toggle sold status |
