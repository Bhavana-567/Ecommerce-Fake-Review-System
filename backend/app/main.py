from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database import db
from app.routes.auth_routes import router as auth_router
from app.routes.product_routes import router as product_router
from app.routes.review_routes import router as review_router
from app.routes.admin_routes import router as admin_router

app = FastAPI(
    title="E-Commerce Fake Review Detection System",
    version="1.0.0"
)
# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
          "http://localhost:5174",
        "http://127.0.0.1:5174",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.include_router(
    auth_router,
    prefix="/auth",
    tags=["Authentication"]
)

app.include_router(
    product_router,
    prefix="/products",
    tags=["Products"]
    )

app.include_router(
    review_router,
    prefix="/reviews",
    tags=["Reviews"]
)

app.include_router(
    admin_router,
    prefix="/admin",
    tags=["Admin"]
)

'''app.include_router(auth_router, prefix="/auth", tags=["Authentication"])
app.include_router(product_router, prefix="/products", tags=["Products"])
app.include_router(review_router, prefix="/reviews", tags=["Reviews"])
app.include_router(admin_router, prefix="/admin", tags=["Admin"])'''

@app.get("/")
def home():
    return {
        "message": "Welcome to the Fake Review Detection API"
    }