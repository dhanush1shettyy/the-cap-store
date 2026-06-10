import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from backend.app.main import app
from backend.app.database import Base, get_db
from backend.app.routes.products import seed_products

# Setup isolated test database
SQLALCHEMY_DATABASE_URL = "sqlite:///./test.db"
engine = create_engine(SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False})
TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Recreate all tables for testing
Base.metadata.drop_all(bind=engine)
Base.metadata.create_all(bind=engine)

# Seed products once in test database
db = TestingSessionLocal()
seed_products(db)
db.close()

def override_get_db():
    try:
        db = TestingSessionLocal()
        yield db
    finally:
        db.close()

app.dependency_overrides[get_db] = override_get_db

client = TestClient(app)

# --- REUSABLE TEST STATE ---
test_user_email = "tester@capstore.com"
test_user_password = "password123"
auth_headers = {}

def test_health():
    response = client.get("/api/health")
    assert response.status_code == 200
    assert response.json()["status"] == "healthy"

def test_register():
    response = client.post(
        "/api/auth/register",
        json={
            "email": test_user_email,
            "password": test_user_password,
            "full_name": "Travis Tester"
        }
    )
    assert response.status_code == 201
    data = response.json()
    assert data["email"] == test_user_email
    assert "id" in data

def test_register_duplicate():
    response = client.post(
        "/api/auth/register",
        json={
            "email": test_user_email,
            "password": test_user_password,
            "full_name": "Another Name"
        }
    )
    assert response.status_code == 400
    assert "exists" in response.json()["detail"]

def test_login():
    global auth_headers
    response = client.post(
        "/api/auth/login",
        json={
            "email": test_user_email,
            "password": test_user_password
        }
    )
    assert response.status_code == 200
    data = response.json()
    assert "access_token" in data
    assert data["token_type"] == "bearer"
    auth_headers = {"Authorization": f"Bearer {data['access_token']}"}

def test_get_me():
    response = client.get("/api/auth/me", headers=auth_headers)
    assert response.status_code == 200
    assert response.json()["email"] == test_user_email

def test_get_products():
    response = client.get("/api/products")
    assert response.status_code == 200
    products = response.json()
    assert len(products) > 0
    # The seeded caps should be visible
    assert any(p["brand"] == "BAPE" for p in products)

def test_get_products_with_filter():
    response = client.get("/api/products?brand=Supreme")
    assert response.status_code == 200
    products = response.json()
    assert len(products) == 3
    assert all(p["brand"] == "Supreme" for p in products)

def test_cart_operations():
    # 1. Fetch empty cart
    response = client.get("/api/cart", headers=auth_headers)
    assert response.status_code == 200
    assert response.json()["total_items"] == 0
    
    # 2. Get a valid product ID
    prod_resp = client.get("/api/products")
    first_product_id = prod_resp.json()[0]["id"]
    
    # 3. Add to cart
    add_resp = client.post(
        "/api/cart",
        headers=auth_headers,
        json={"product_id": first_product_id, "quantity": 2}
    )
    assert add_resp.status_code == 201
    assert add_resp.json()["quantity"] == 2
    cart_item_id = add_resp.json()["id"]
    
    # 4. Check cart subtotal
    cart_resp = client.get("/api/cart", headers=auth_headers)
    assert cart_resp.status_code == 200
    assert cart_resp.json()["total_items"] == 2
    assert cart_resp.json()["subtotal"] > 0
    
    # 5. Update cart item quantity
    put_resp = client.put(
        f"/api/cart/{cart_item_id}",
        headers=auth_headers,
        json={"quantity": 5}
    )
    assert put_resp.status_code == 200
    assert put_resp.json()["quantity"] == 5
    
    # 6. Delete cart item
    del_resp = client.delete(f"/api/cart/{cart_item_id}", headers=auth_headers)
    assert del_resp.status_code == 204
    
    # 7. Check empty again
    cart_resp_final = client.get("/api/cart", headers=auth_headers)
    assert cart_resp_final.json()["total_items"] == 0
