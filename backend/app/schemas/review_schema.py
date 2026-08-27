from pydantic import BaseModel

class ReviewSchema(BaseModel):
    product_id: str
    
    review: str
    rating: int