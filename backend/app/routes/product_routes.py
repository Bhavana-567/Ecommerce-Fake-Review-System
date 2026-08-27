from fastapi import APIRouter, Depends

from app.services.product_service import (
    add_product,
    get_products,
    get_product,
    update_product,
    delete_product
)

from app.dependencies.auth import admin_required


router = APIRouter()


# Anyone can view products
@router.get("/")
def products():
    return {
        "products": get_products()
    }


# Anyone can view one product
@router.get("/{product_id}")
def product(product_id: str):
    return get_product(product_id)


# ADMIN ONLY - Add product
@router.post("/")
def create_product(
    product: dict,
    admin=Depends(admin_required)
):
    return add_product(product)


# ADMIN ONLY - Update product
@router.put("/{product_id}")
def edit_product(
    product_id: str,
    product: dict,
    admin=Depends(admin_required)
):
    return update_product(product_id, product)


# ADMIN ONLY - Delete product
@router.delete("/{product_id}")
def remove_product(
    product_id: str,
    admin=Depends(admin_required)
):
    return delete_product(product_id)