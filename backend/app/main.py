from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from backend.app.database import engine, Base, SessionLocal
from backend.app.routes import auth, products, cart
from backend.app.routes.products import seed_products
from contextlib import asynccontextmanager

# Setup database tables automatically
Base.metadata.create_all(bind=engine)

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup actions
    db = SessionLocal()
    try:
        seed_products(db)
    finally:
        db.close()
    yield
    # Shutdown actions (if any)

app = FastAPI(
    title="The Cap Store API",
    description="Sleek e-commerce API supporting authentication, product catalogs, and custom cart features.",
    version="1.0.0",
    lifespan=lifespan
)

# CORS configuration
origins = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register routes
app.include_router(auth.router)
app.include_router(products.router)
app.include_router(cart.router)

@app.get("/api/health")
def health_check():
    return {"status": "healthy", "service": "The Cap Store API"}
