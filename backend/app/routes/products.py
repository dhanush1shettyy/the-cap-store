from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy import or_
from typing import List, Optional
from backend.app.database import get_db
from backend.app.models import Product
from backend.app.schemas import ProductResponse, ProductCreate

router = APIRouter(prefix="/api/products", tags=["products"])

@router.get("", response_model=List[ProductResponse])
def get_products(
    search: Optional[str] = None,
    brand: Optional[str] = None,
    category: Optional[str] = None,
    sort_by: Optional[str] = None,
    db: Session = Depends(get_db)
):
    query = db.query(Product)
    
    # Filtering
    if search:
        search_filter = f"%{search}%"
        query = query.filter(
            or_(
                Product.name.ilike(search_filter),
                Product.description.ilike(search_filter),
                Product.brand.ilike(search_filter)
            )
        )
    if brand:
        query = query.filter(Product.brand.ilike(brand))
    if category:
        # Category matches could be close or exact
        query = query.filter(Product.category.ilike(category))
        
    # Sorting
    if sort_by == "popularity":
        query = query.order_by(Product.popularity.desc())
    elif sort_by == "price_asc":
        query = query.order_by(Product.price.asc())
    elif sort_by == "price_desc":
        query = query.order_by(Product.price.desc())
    elif sort_by == "newest":
        query = query.order_by(Product.created_at.desc())
    else:
        # Default sort by popularity
        query = query.order_by(Product.popularity.desc())
        
    return query.all()

@router.get("/{id}", response_model=ProductResponse)
def get_product(id: int, db: Session = Depends(get_db)):
    product = db.query(Product).filter(Product.id == id).first()
    if not product:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Product with ID {id} not found."
        )
    return product

@router.post("", response_model=ProductResponse, status_code=status.HTTP_201_CREATED)
def create_product(product_in: ProductCreate, db: Session = Depends(get_db)):
    product = Product(**product_in.dict())
    db.add(product)
    db.commit()
    db.refresh(product)
    return product

@router.put("/{id}", response_model=ProductResponse)
def update_product(id: int, product_in: ProductCreate, db: Session = Depends(get_db)):
    product = db.query(Product).filter(Product.id == id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    
    for key, value in product_in.dict().items():
        setattr(product, key, value)
        
    db.commit()
    db.refresh(product)
    return product

@router.delete("/{id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_product(id: int, db: Session = Depends(get_db)):
    product = db.query(Product).filter(Product.id == id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    db.delete(product)
    db.commit()
    return None


# --------------- Seed Data ---------------
# 18 curated caps (3 per brand), replacing all old products.

SEED_CAPS = [
    # ── Supreme ──────────────────────────────────────────────
    {
        "name": "Supreme Box Logo Camp Cap",
        "brand": "Supreme",
        "price": 10000,
        "description": "The undisputed king of streetwear headwear. Premium heavyweight cotton twill with the iconic Supreme box logo embroidered in bold red on the front panel. Flat brim with adjustable strap closure. A grail-tier piece for any collection.",
        "category": "Camp Caps",
        "image_url": "/images/supreme_box_logo.png",
        "popularity": 9.9,
        "stock": 8,
    },
    {
        "name": "Supreme Washed Chino Twill Camp Cap",
        "brand": "Supreme",
        "price": 7500,
        "description": "Stone-washed chino twill with a relaxed camp-cap profile and understated Supreme detailing. Lightweight, easy to wear, and built for daily rotation.",
        "category": "Camp Caps",
        "image_url": "/images/supreme_washed_chino.png",
        "popularity": 9.6,
        "stock": 12,
    },
    {
        "name": "Supreme Military Camp Cap",
        "brand": "Supreme",
        "price": 13500,
        "description": "Military-inspired Supreme camp cap with a structured five-panel shape, durable cotton build, and adjustable rear closure.",
        "category": "Camp Caps",
        "image_url": "/images/supreme_corduroy.png",
        "popularity": 9.3,
        "stock": 15,
    },
    # ── BAPE ─────────────────────────────────────────────────
    {
        "name": "BAPE ABC Camo Cap",
        "brand": "BAPE",
        "price": 13700,
        "description": "Signature A Bathing Ape ABC camo print in dark tones. Structured six-panel construction with embroidered ape head on the front. Adjustable snapback closure. A staple of Japanese streetwear culture.",
        "category": "Snapbacks",
        "image_url": "/images/bape_camo.png",
        "popularity": 9.8,
        "stock": 10,
    },
    {
        "name": "BAPE Shark Cap",
        "brand": "BAPE",
        "price": 14500,
        "description": "Bold shark-face graphic embroidered across the front panel. Premium cotton twill construction with flat brim and classic snap closure. Unmistakable BAPE DNA in every stitch.",
        "category": "Snapbacks",
        "image_url": "/images/bape_shark.png",
        "popularity": 9.5,
        "stock": 9,
    },
    {
        "name": "BAPE College Logo Cap",
        "brand": "BAPE",
        "price": 14400,
        "description": "Collegiate-style ape-head emblem on a structured black cap. Breathable eyelets and adjustable buckle strap. The perfect fusion of campus style and Harajuku hype.",
        "category": "Dad Caps",
        "image_url": "/images/bape_college.png",
        "popularity": 9.2,
        "stock": 14,
    },
    # ── Off-White ────────────────────────────────────────────
    {
        "name": "Off-White Arrow Logo Cap",
        "brand": "Off-White",
        "price": 26000,
        "description": "Bold cross-arrow motif embroidered on a premium structured cap. High-fashion streetwear styling with an adjustable rear closure.",
        "category": "Dad Caps",
        "image_url": "/images/offwhite_arrow_cap.png",
        "popularity": 9.7,
        "stock": 7,
    },
    {
        "name": "Off-White Diagonal Logo Cap",
        "brand": "Off-White",
        "price": 18000,
        "description": "Signature diagonal Off-White branding on a premium cap with a clean street-luxury profile and adjustable fit.",
        "category": "Streetwear",
        "image_url": "/images/offwhite_embroidered.jpg",
        "popularity": 9.4,
        "stock": 11,
    },
    {
        "name": "Off-White Industrial Logo Cap",
        "brand": "Off-White",
        "price": 14000,
        "description": "Industrial Off-White branding with utilitarian detailing, a structured crown, and a clean adjustable closure.",
        "category": "Streetwear",
        "image_url": "/images/offwhite_industrial.jpg",
        "popularity": 9.1,
        "stock": 13,
    },
    # ── Stüssy ───────────────────────────────────────────────
    {
        "name": "Stüssy Stock Logo Cap",
        "brand": "Stüssy",
        "price": 11000,
        "description": "The classic Stüssy stock logo in bold red embroidery on a black cotton twill dad cap. Unstructured six-panel design with adjustable strap. California streetwear heritage.",
        "category": "Dad Caps",
        "image_url": "/images/stussy_stock_cap.png",
        "popularity": 9.2,
        "stock": 25,
    },
    {
        "name": "Stüssy Basic Trucker Cap",
        "brand": "Stüssy",
        "price": 6200,
        "description": "Classic Stüssy trucker silhouette with a breathable mesh back, curved brim, and easy snapback adjustment.",
        "category": "Truckers",
        "image_url": "/images/stussy_washed.jpg",
        "popularity": 9.0,
        "stock": 20,
    },
    {
        "name": "Stüssy Crown Strapback Cap",
        "brand": "Stüssy",
        "price": 17500,
        "description": "Crown strapback cap with Stüssy's relaxed streetwear shape, embroidered detailing, and adjustable rear strap.",
        "category": "Strapbacks",
        "image_url": "/images/stussy_world_tour.jpg",
        "popularity": 9.1,
        "stock": 18,
    },
    # ── Carhartt WIP ─────────────────────────────────────────
    {
        "name": "Carhartt WIP Madison Logo Cap",
        "brand": "Carhartt WIP",
        "price": 4500,
        "description": "Workwear-inspired Madison logo embroidered on heavy stone-washed black canvas. Unstructured six-panel crown with pre-curved brim and adjustable strap. Built tough, styled sharp.",
        "category": "Dad Caps",
        "image_url": "/images/carhartt_madison.jpg",
        "popularity": 8.9,
        "stock": 30,
    },
    {
        "name": "Carhartt WIP Backley Cap",
        "brand": "Carhartt WIP",
        "price": 4500,
        "description": "Five-panel Backley cap in garment-dyed black canvas with Carhartt 'C' logo patch. Flat brim, adjustable snap strap, and interior taping for comfort. Utility meets style.",
        "category": "Camp Caps",
        "image_url": "/images/carhartt_backley.jpg",
        "popularity": 8.7,
        "stock": 22,
    },
    {
        "name": "Carhartt WIP Harlem Cap",
        "brand": "Carhartt WIP",
        "price": 2600,
        "description": "Low-profile Carhartt WIP Harlem cap with workwear roots, understated branding, and an easy everyday fit.",
        "category": "Dad Caps",
        "image_url": "/images/carhartt_script.jpg",
        "popularity": 8.8,
        "stock": 18,
    },
    # ── New Era ──────────────────────────────────────────────
    {
        "name": "New Era Yankees 59FIFTY",
        "brand": "New Era",
        "price": 4000,
        "description": "The gold standard in fitted headwear. Official MLB 59FIFTY with classic Yankees embroidery in white on deep black. High-crown structured crown, flat brim, and embroidered New Era flag on the side.",
        "category": "Fitted Caps",
        "image_url": "/images/newera_yankees.jpg",
        "popularity": 9.0,
        "stock": 20,
    },
    {
        "name": "New Era Dodgers 9FORTY",
        "brand": "New Era",
        "price": 3500,
        "description": "Los Angeles Dodgers 9FORTY with a pre-curved brim, adjustable strap, and everyday New Era comfort.",
        "category": "Dad Caps",
        "image_url": "/images/newera_9forty.jpg",
        "popularity": 8.8,
        "stock": 28,
    },
    {
        "name": "New Era White Sox 9FIFTY",
        "brand": "New Era",
        "price": 4000,
        "description": "Chicago White Sox 9FIFTY snapback with a structured crown, flat brim, and adjustable snap closure.",
        "category": "Snapbacks",
        "image_url": "/images/newera_bulls.jpg",
        "popularity": 9.1,
        "stock": 16,
    },
]


def seed_products(db: Session):
    """Clear existing products and seed with the curated 18-cap catalog."""
    # Always re-seed: delete old rows first
    db.query(Product).delete()
    db.commit()

    for cap in SEED_CAPS:
        db.add(Product(**cap))

    db.commit()
