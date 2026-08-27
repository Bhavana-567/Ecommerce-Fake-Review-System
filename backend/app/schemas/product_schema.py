from pydantic import BaseModel

class ProductSchema(BaseModel):
    name: str
    description: str
    category: str
    price: float