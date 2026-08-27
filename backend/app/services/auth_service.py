from app.database import users_collection
from app.utils.auth import hash_password, verify_password
from app.utils.jwt_handler import create_access_token


def register_user(user):

    existing_user = users_collection.find_one({"email": user.email})

    if existing_user:
        return {
            "success": False,
            "message": "Email already exists"
        }

    user_data = {
        "name": user.name,
        "email": user.email,
        "password": hash_password(user.password),
        "role": "user"
    }

    users_collection.insert_one(user_data)

    return {
        "success": True,
        "message": "Registration Successful"
    }


def login_user(user):

    existing_user = users_collection.find_one({"email": user.email})

    if not existing_user:
        return {
            "success": False,
            "message": "User not found"
        }

    if not verify_password(user.password, existing_user["password"]):
        return {
            "success": False,
            "message": "Invalid Password"
        }

    token = create_access_token(
        {
            "email": existing_user["email"],
            "role": existing_user["role"]
        }
    )

    return {
        "success": True,
        "access_token": token,
        "token_type": "bearer"
    }