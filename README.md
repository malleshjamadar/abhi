# SnapNest

SnapNest is a full-stack social media application scaffold inspired by Instagram. It includes JWT authentication, profile management, posts, stories, messaging, notifications, explore, and a responsive React frontend with Tailwind CSS.

## Stack

- Frontend: React, Vite, Tailwind CSS
- Backend: Node.js, Express
- Database: PostgreSQL
- Media storage: Cloudinary
- Auth: JWT with refresh tokens

## Project structure

```text
.
|- client/
|  |- src/
|  |  |- components/
|  |  |- context/
|  |  |- data/
|  |  |- layouts/
|  |  |- pages/
|  |  |- services/
|  |  |- utils/
|  |  |- App.jsx
|  |  |- index.css
|  |  |- main.jsx
|  |- package.json
|  |- tailwind.config.js
|  |- vite.config.js
|- server/
|  |- database/
|  |  |- schema.sql
|  |- src/
|  |  |- config/
|  |  |- controllers/
|  |  |- middleware/
|  |  |- routes/
|  |  |- services/
|  |  |- utils/
|  |  |- app.js
|  |  |- server.js
|  |- package.json
|- package.json
```

## API endpoints

### Auth

- `POST /api/auth/signup`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `POST /api/auth/forgot-password`
- `POST /api/auth/reset-password`

### Profiles

- `GET /api/profiles/:username`
- `PUT /api/profiles/me`
- `POST /api/profiles/:userId/follow`
- `DELETE /api/profiles/:userId/follow`
- `GET /api/profiles/:userId/followers`
- `GET /api/profiles/:userId/following`

### Posts and feed

- `GET /api/feed?limit=10&cursor=<timestamp>`
- `POST /api/posts`
- `PUT /api/posts/:postId`
- `DELETE /api/posts/:postId`
- `POST /api/posts/:postId/likes`
- `POST /api/posts/:postId/comments`

### Stories

- `GET /api/stories`
- `POST /api/stories`

### Messages

- `GET /api/messages/conversations`
- `POST /api/messages/conversations`
- `GET /api/messages/conversations/:conversationId/messages`
- `POST /api/messages/conversations/:conversationId/messages`

### Explore and notifications

- `GET /api/explore/search?q=<query>`
- `GET /api/explore/trending`
- `GET /api/notifications`
- `PATCH /api/notifications/:notificationId/read`

## Environment variables

Create `server/.env`:

```env
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
DATABASE_URL=postgres://postgres:postgres@localhost:5432/snapnest
JWT_ACCESS_SECRET=replace-with-strong-access-secret
JWT_REFRESH_SECRET=replace-with-strong-refresh-secret
JWT_RESET_SECRET=replace-with-strong-reset-secret
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
```

Create `client/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

## Run locally

1. Install dependencies:

   ```bash
   npm install
   npm --workspace client install
   npm --workspace server install
   ```

2. Create the PostgreSQL database:

   ```sql
   CREATE DATABASE snapnest;
   ```

3. Apply the schema in [server/database/schema.sql](/c:/Users/Admin/OneDrive/APP/server/database/schema.sql).
4. Add the environment files shown above.
5. Start both apps:

   ```bash
   npm run dev
   ```

## Deployment

- Frontend: build `client` and deploy to Vercel or Netlify.
- Backend: deploy `server` to Render, Railway, or Fly.io.
- Database: use managed PostgreSQL such as Neon or Supabase.
- Storage: configure Cloudinary keys in production.

## Notes

- Dependencies are not installed in this workspace, so I could not run the app here.
- The codebase is a strong starter scaffold, not a production-hardened release.
