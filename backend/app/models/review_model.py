from pydantic import BaseModel

class Review(BaseModel):
    product_id: str
    user_id: str
    review_text: str
    rating: int