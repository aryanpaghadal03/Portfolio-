# Aryan Paghdal's Portfolio

A full-stack portfolio built with **MongoDB, Express.js, React, TypeScript, Tailwind CSS, and Node.js**.

## Structure

```
portfolio/
├── client/          # React + Vite + TypeScript frontend (Vercel)
├── server/          # Express + Mongoose + TypeScript API (Render)
├── render.yaml      # Render deployment blueprint for backend
└── package.json     # Root workspace scripts
```

## Local Development

```bash
npm install
npm install --prefix client
npm install --prefix server
npm run dev
```

- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:5000`
- Health check: `http://localhost:5000/health`

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Server & database health check |
| GET | `/api/profile` | Portfolio profile, education, certifications |
| GET | `/api/projects` | List projects (`?category=`, `?featured=`, `?search=`) |
| GET | `/api/projects/featured` | Featured projects |
| GET | `/api/projects/:id` | Single project details |
| GET | `/api/skills` | List technical skills |
| GET | `/api/experience` | List work/internship experience |
| POST | `/api/contact` | Submit contact message to MongoDB |
| GET | `/api/resume` | Download `Aryan_Paghdal_Resume.pdf` (synced from GitHub with local fallback) |

## Deploying Live

### 1. Database (MongoDB Atlas)
1. Create a free cluster on [MongoDB Atlas](https://www.mongodb.com/atlas).
2. Allow network access (`0.0.0.0/0`) and create a database user.
3. Copy your `mongodb+srv://...` connection string.

### 2. Backend (Render)
1. Push this repository to GitHub.
2. Create a new **Web Service** on [Render](https://render.com) connected to your GitHub repo:
   - **Root Directory**: `server`
   - **Build Command**: `npm install --include=dev && npm run build`
   - **Start Command**: `npm start`
   - **Health Check Path**: `/health`
3. Set Environment Variables on Render:
   - `NODE_ENV=production`
   - `MONGODB_URI=<your-mongodb-atlas-uri>`
   - `CLIENT_URL=https://<your-vercel-app>.vercel.app`

### 3. Frontend (Vercel)
1. Import the same GitHub repository on [Vercel](https://vercel.com):
   - **Root Directory**: `client`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
2. Set Environment Variable on Vercel:
   - `VITE_API_URL=https://<your-render-service>.onrender.com/api`
3. Deploy, then add the live Vercel URL to `CLIENT_URL` on Render.

## Scripts

```bash
npm run type-check
npm run lint
npm run build
npm test
```
