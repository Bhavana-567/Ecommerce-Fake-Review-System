from app.database import products_collection
from bson import ObjectId


def add_product(product):

    product_data = {
        "name": product["name"],
        "description": product["description"],
        "category": product["category"],
        "price": product["price"]
    }

    result = products_collection.insert_one(product_data)

    return {
        "success": True,
        "message": "Product Added Successfully",
        "product_id": str(result.inserted_id)
    }


def get_products():

    products = []

    for product in products_collection.find():

        product["_id"] = str(product["_id"])

        products.append(product)

    return products


def get_product(product_id):

    product = products_collection.find_one(
        {"_id": ObjectId(product_id)}
    )

    if not product:
        return {
            "message": "Product not found"
        }

    product["_id"] = str(product["_id"])

    return product


def update_product(product_id, product):

    result = products_collection.update_one(
        {"_id": ObjectId(product_id)},
        {
            "$set": {
                "name": product["name"],
                "description": product["description"],
                "category": product["category"],
                "price": product["price"]
            }
        }
    )

    if result.matched_count == 0:
        return {
            "message": "Product not found"
        }

    return {
        "message": "Product Updated Successfully"
    }


def delete_product(product_id):

    result = products_collection.delete_one(
        {"_id": ObjectId(product_id)}
    )

    if result.deleted_count == 0:
        return {
            "message": "Product not found"
        }

    return {
        "message": "Product Deleted Successfully"
    }