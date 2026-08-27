from fastapi import APIRouter, Depends, HTTPException

from app.database import reviews_collection
from app.dependencies.auth import admin_required

router = APIRouter()


@router.get("/")
def admin_dashboard(
    user=Depends(admin_required)
):
    return {
        "success": True,
        "message": "Admin API Working",
        "admin": user["email"]
    }


@router.get("/reviews")
def get_all_reviews(
    user=Depends(admin_required)
):
    reviews = []

    for review in reviews_collection.find():
        review["_id"] = str(review["_id"])
        reviews.append(review)

    return {
        "success": True,
        "reviews": reviews
    }


@router.delete("/reviews/{review_id}")
def delete_review(
    review_id: str,
    user=Depends(admin_required)
):
    from bson import ObjectId

    try:
        result = reviews_collection.delete_one({
            "_id": ObjectId(review_id)
        })

        if result.deleted_count == 0:
            raise HTTPException(
                status_code=404,
                detail="Review not found"
            )

        return {
            "success": True,
            "message": "Review deleted successfully"
        }

    except Exception:
        raise HTTPException(
            status_code=400,
            detail="Invalid review ID"
        )