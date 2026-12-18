# Campus Bazaar

A full-stack campus marketplace where students can buy and sell second-hand products within their college community.

Campus Bazaar provides a platform to browse available products, manage personal listings, and connect buyers and sellers through a simple marketplace experience.

## 🌐 Live Demo

**[Visit Campus Bazaar](https://campus-marketplace-omega-seven.vercel.app/)**

## ✨ Features

- **User Authentication:** Sign up and log in with JWT-based authentication.
- **Browse Listings:** Explore products available on the marketplace.
- **Search & Filter:** Find products using search and category filters.
- **Product Details:** View individual product information and images.
- **Create Listings:** Post products for sale with image uploads.
- **Listing Management:** Edit or delete your own listings.
- **Buyer & Seller Roles:** Users can browse products and manage their own listings.
- **Image Storage:** Upload and manage product images using Cloudinary.

## 🛠️ Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite, JavaScript |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| Authentication | JWT |
| Image Storage | Cloudinary |
| Deployment | Vercel, Render |

## 📁 Project Structure

```text
campus-marketplace/
├── client/
│   └── src/
│       ├── api/
│       ├── components/
│       ├── context/
│       └── pages/
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── server.js
│
├── .gitignore
└── SETUP.md
```

## ⚙️ Getting Started

### Prerequisites

- Node.js 18+
- MongoDB Atlas account
- Cloudinary account

### 1. Clone the repository

```bash
git clone https://github.com/mahijaiswal2207-maker/campus-marketplace.git
cd campus-marketplace
```

### 2. Set up the backend

```bash
cd server
cp .env.example .env
npm install
npm run dev
```

Configure the following environment variables in `server/.env`:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
CLIENT_URL=http://localhost:5173
```

### 3. Set up the frontend

Open another terminal:

```bash
cd client
cp .env.example .env.local
npm install
npm run dev
```

Add the frontend API URL to `client/.env.local`:

```env
VITE_API_URL=http://localhost:5000/api
```

The application will be available at:

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000`

For detailed setup and deployment instructions, see [SETUP.md](SETUP.md).

## 🚀 Deployment

- **Frontend:** Deployed on Vercel.
- **Backend:** Deployed on Render.
- **Database:** MongoDB Atlas.
- **Image Storage:** Cloudinary.

---

Built as a full-stack web development project to explore authentication, REST APIs, database integration, image uploads, and deployment.
