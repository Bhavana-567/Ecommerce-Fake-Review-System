from pymongo import MongoClient
from app.config import settings

try:
    client = MongoClient(settings.MONGO_URI)

    # Test connection
    client.admin.command("ping")
    print("✅ Connected to MongoDB Atlas Successfully!")

    db = client[settings.DATABASE_NAME]

    users_collection = db["users"]
    products_collection = db["products"]
    reviews_collection = db["reviews"]
    predictions_collection = db["predictions"]

except Exception as e:
    print("❌ MongoDB Connection Failed")
    print(e)