# AI Thumbnail Generator

AI Thumbnail Generator is a full-stack application for creating, previewing, and managing YouTube thumbnails. The React client signs in through cookie-based sessions, while the Express API creates generation jobs, calls Google Gemini for image generation, and uploads the result to Cloudinary.

## Features

- Account registration, login, session verification, and logout
- AI-generated thumbnails with title, style, aspect ratio, color scheme, and extra prompt options
- Per-user thumbnail history
- Thumbnail detail and deletion endpoints
- MongoDB session storage
- Cloudinary-hosted generated images

## Technology Stack

- **Client:** React 19, Vite, TypeScript, Tailwind CSS, Axios, React Router
- **Server:** Express 5, TypeScript, tsx, Mongoose
- **Authentication:** Express sessions with MongoDB session storage
- **AI and media:** Google Gemini API and Cloudinary
- **Database:** MongoDB Atlas or a local MongoDB deployment

## Project Structure

```text
AI-Thumbnail-Generator/
├── client/                 # React application
│   └── src/
│       ├── components/
│       ├── context/
│       ├── pages/
│       └── sections/
├── server/                 # Express API
│   ├── configs/
│   ├── controllers/
│   ├── middlewares/
│   ├── models/
│   └── routes/
├── openapi.yaml            # API contract
└── package.json            # Workspace scripts
```

## Prerequisites

- Node.js 20 or newer
- npm
- A MongoDB connection string
- A Google Gemini API key
- A Cloudinary account and URL

## Environment Variables

Create `server/.env`:

```dotenv
PORT=3000
SESSION_SECRET=replace-with-a-long-random-secret
MONGODB_URI=mongodb+srv://username:password@cluster.example.mongodb.net/database
GEMINI_API_KEY=your-gemini-api-key
CLOUDINARY_URL=cloudinary://api-key:api-secret@cloud-name
```

Create `client/.env`:

```dotenv
VITE_BASE_URL=http://localhost:3000
```

Do not commit real credentials or API keys. The checked-in `.gitignore` excludes `server/.env`, and the client environment file should not contain secrets.

## Installation

From the project root:

```powershell
npm install
npm --prefix client install
npm --prefix server install
```

## Running Locally

Start the API:

```powershell
npm run start:server
```

For server auto-reload:

```powershell
npm run server
```

Start the Vite client in another terminal:

```powershell
npm run dev
```

The client is available at `http://localhost:5173` and the API at `http://localhost:3000`.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the client development server |
| `npm run build` | Build the client for production |
| `npm run lint` | Run client ESLint checks |
| `npm run preview` | Preview the client production build |
| `npm run start:server` | Start the API once |
| `npm run server` | Start the API with nodemon |

Server-only checks:

```powershell
npm --prefix server run build
npm --prefix server run start
```

## API Contract

The complete OpenAPI 3.1 contract is maintained in [openapi.yaml](./openapi.yaml).

It documents:

- `GET /` - API health response
- `POST /api/auth/register` - Register and create a session
- `POST /api/auth/login` - Authenticate and create a session
- `GET /api/auth/verify` - Verify the current session
- `POST /api/auth/logout` - Destroy the current session
- `POST /api/thumbnail/generate` - Generate a thumbnail
- `DELETE /api/thumbnail/delete/{id}` - Delete a thumbnail
- `GET /api/user/thumbnails` - List thumbnails owned by the session user
- `GET /api/user/thumbnail/{id}` - Get one owned thumbnail

The API uses an HTTP-only session cookie named by Express Session. The client must use credentials in requests, and the API must allow the client origin with credentials enabled.

Example contract validation or documentation tooling may load `openapi.yaml` directly in Swagger UI, Redoc, or an OpenAPI-compatible Postman environment.

## Production Notes

- Set `VITE_BASE_URL` to the deployed API origin.
- Use secure session cookies and HTTPS behind a production reverse proxy.
- Restrict CORS to the deployed client origin.
- Configure MongoDB network access and Cloudinary credentials for the deployment environment.
- Keep API keys outside source control.
