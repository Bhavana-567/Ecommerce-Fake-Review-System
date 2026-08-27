from fastapi import APIRouter, Depends

from app.schemas.review_schema import ReviewSchema
from app.services.review_service import (
    add_review, 
    get_reviews,
    get_review_count,
    get_average_rating,
    get_review_stats
)
from app.dependencies.auth import get_current_user

router = APIRouter()


@router.post("/")
def create_review(
    review: ReviewSchema,
    user=Depends(get_current_user)
):
    return add_review(review, user)


@router.get("/")
def all_reviews():
    return get_reviews()
@router.get("/count/{product_id}")
def review_count(product_id: str):

    count = get_review_count(product_id)

    return {
        "product_id": product_id,
        "count": count
    }
@router.get("/rating/{product_id}")
def average_rating(product_id: str):

    rating = get_average_rating(product_id)

    return {
        "product_id": product_id,
        "average_rating": rating
    }
@router.get("/stats/{product_id}")
def review_stats(product_id: str):

    return get_review_stats(product_id)
@router.get("/{product_id}")
def product_reviews(product_id: str):
    return get_reviews(product_id)
