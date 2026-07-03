# Deployment Guide

## Option 1: Render (Recommended — Free Tier)

Best for getting a live URL without managing a server.

### Steps

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial production deployment"
   git remote add origin https://github.com/YOUR_USERNAME/webi.git
   git push -u origin main
   ```

2. **Deploy on Render**
   - Go to [render.com](https://render.com) and sign up
   - Click **New → Blueprint**
   - Connect your GitHub repo
   - Render reads `render.yaml` and creates the web service + PostgreSQL database
   - After deploy, set these env vars in the Render dashboard:
     - `FRONTEND_URL` = your Render URL (e.g. `https://webi.onrender.com`)
     - `CORS_ORIGINS` = same URL
   - Save the generated `ADMIN_PASSWORD` from the dashboard

3. **Access your site**
   - Visit your Render URL
   - Admin login: `bhumi.bhadre5@gmail.com` + generated password

> Free tier services spin down after inactivity; first load may take ~30 seconds.

---

## Option 2: Docker (VPS / Cloud VM)

Requires Docker installed on the server.

```bash
# Clone repo on server
git clone https://github.com/YOUR_USERNAME/webi.git
cd webi

# Set production secrets
export SECRET_KEY="your-long-random-secret"
export POSTGRES_PASSWORD="strong-db-password"
export ADMIN_PASSWORD="strong-admin-password"
export FRONTEND_URL="https://yourdomain.com"

# Build and run
docker compose -f docker-compose.prod.yml up -d --build
```

Site runs at `http://your-server:8080`. Put Nginx/Caddy in front for HTTPS.

---

## Option 3: Local Production (Testing)

```powershell
# Windows
.\scripts\build-prod.ps1
cd backend
$env:SERVE_STATIC="true"
.\venv\Scripts\uvicorn app.main:app --host 0.0.0.0 --port 8080
```

```bash
# macOS/Linux
./scripts/build-prod.sh
cd backend
SERVE_STATIC=true uvicorn app.main:app --host 0.0.0.0 --port 8080
```

Visit **http://localhost:8080**

---

## Production Checklist

- [ ] Change `SECRET_KEY` to a long random string
- [ ] Change `ADMIN_PASSWORD` from default
- [ ] Set `FRONTEND_URL` and `CORS_ORIGINS` to your live domain
- [ ] Use PostgreSQL (not SQLite) — automatic on Render/Docker prod
- [ ] Enable SMTP (`SMTP_ENABLED=true`) for email notifications
- [ ] Add HTTPS via Render (automatic) or reverse proxy (Docker/VPS)

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `DATABASE_URL` | Yes | PostgreSQL connection string |
| `SECRET_KEY` | Yes | JWT signing key |
| `ADMIN_EMAIL` | Yes | Admin account email |
| `ADMIN_PASSWORD` | Yes | Admin account password |
| `FRONTEND_URL` | Yes | Public site URL |
| `CORS_ORIGINS` | Yes | Comma-separated allowed origins |
| `SERVE_STATIC` | Yes | Set `true` in production |
| `SMTP_ENABLED` | No | Enable email notifications |
