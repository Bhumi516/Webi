from contextlib import asynccontextmanager
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
import os
from app.config import get_settings
from app.database import engine, Base, SessionLocal
from app.auth import get_password_hash, get_user_by_email
from app.models.user import User, UserRole
from app.models.portfolio import PortfolioItem
from app.models.testimonial import Testimonial
from app.routers import auth, projects, dashboard, portfolio, testimonials, contact, files
from app.services.storage import ensure_upload_dir

settings = get_settings()


def seed_data():
    db = SessionLocal()
    try:
        admin = get_user_by_email(db, settings.admin_email)
        if not admin:
            admin = User(
                email=settings.admin_email,
                full_name=settings.admin_name,
                hashed_password=get_password_hash(settings.admin_password),
                role=UserRole.admin,
            )
            db.add(admin)

        if db.query(PortfolioItem).count() == 0:
            samples = [
                PortfolioItem(
                    title="Bella Vista Restaurant",
                    category="Restaurant",
                    description="A modern restaurant website with online menu, reservations, and gallery.",
                    image_url="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&h=400&fit=crop",
                    live_demo_url="#",
                    technologies="React, Tailwind CSS",
                    sort_order=1,
                ),
                PortfolioItem(
                    title="HealthCare Plus Clinic",
                    category="Healthcare",
                    description="Professional healthcare website with appointment booking and doctor profiles.",
                    image_url="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&h=400&fit=crop",
                    live_demo_url="#",
                    technologies="React, FastAPI, PostgreSQL",
                    sort_order=2,
                ),
                PortfolioItem(
                    title="Creative Portfolio Studio",
                    category="Portfolio",
                    description="Elegant portfolio website for a design agency with project showcase.",
                    image_url="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
                    live_demo_url="#",
                    technologies="React, Tailwind CSS",
                    sort_order=3,
                ),
                PortfolioItem(
                    title="EduLearn Platform",
                    category="Educational",
                    description="Educational platform with course listings and student enrollment.",
                    image_url="https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=600&h=400&fit=crop",
                    live_demo_url="#",
                    technologies="React, Node.js, MongoDB",
                    sort_order=4,
                ),
            ]
            db.add_all(samples)

        if db.query(Testimonial).count() == 0:
            samples = [
                Testimonial(
                    client_name="Sarah Mitchell",
                    company="Mitchell & Co.",
                    review="They understood our business needs perfectly and delivered a website that exceeded our expectations. Communication was clear throughout the entire process.",
                    rating=5,
                    sort_order=1,
                ),
                Testimonial(
                    client_name="James Rodriguez",
                    company="Rodriguez Dental",
                    review="Professional, responsive, and detail-oriented. Our new website has helped us attract more patients and looks fantastic on mobile devices.",
                    rating=5,
                    sort_order=2,
                ),
                Testimonial(
                    client_name="Emily Chen",
                    company="Chen's Bakery",
                    review="From the initial discussion to the final launch, the team was transparent and supportive. Highly recommend for any business looking for a custom website.",
                    rating=5,
                    sort_order=3,
                ),
            ]
            db.add_all(samples)

        db.commit()
    finally:
        db.close()


@asynccontextmanager
async def lifespan(app: FastAPI):
    Base.metadata.create_all(bind=engine)
    ensure_upload_dir()
    seed_data()
    yield


app = FastAPI(title="Webi Agency API", version="1.0.0", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.get_cors_origins(),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router, prefix="/api")
app.include_router(projects.router, prefix="/api")
app.include_router(dashboard.router, prefix="/api")
app.include_router(portfolio.router, prefix="/api")
app.include_router(testimonials.router, prefix="/api")
app.include_router(contact.router, prefix="/api")
app.include_router(files.router, prefix="/api")


@app.get("/api/health")
def health_check():
    return {"status": "healthy"}


def _mount_frontend(app: FastAPI) -> None:
    static_dir = os.path.join(os.path.dirname(__file__), "..", "static")
    if not os.path.isdir(static_dir):
        return

    assets_dir = os.path.join(static_dir, "assets")
    if os.path.isdir(assets_dir):
        app.mount("/assets", StaticFiles(directory=assets_dir), name="assets")

    @app.get("/{full_path:path}")
    async def serve_spa(full_path: str):
        if full_path.startswith("api/"):
            raise HTTPException(status_code=404, detail="Not found")
        file_path = os.path.join(static_dir, full_path)
        if full_path and os.path.isfile(file_path):
            return FileResponse(file_path)
        index = os.path.join(static_dir, "index.html")
        if os.path.isfile(index):
            return FileResponse(index)
        raise HTTPException(status_code=404, detail="Not found")


if settings.serve_static:
    _mount_frontend(app)
