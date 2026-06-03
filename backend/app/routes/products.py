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
        "name": "Supreme Box Logo Snapback",
        "brand": "Supreme",
        "price": 120.00,
        "description": "The undisputed king of streetwear headwear. Premium heavyweight cotton twill with the iconic Supreme box logo embroidered in bold red on the front panel. Flat brim with classic snapback closure. A grail-tier piece for any collection.",
        "category": "Snapbacks",
        "image_url": "https://images.unsplash.com/photo-1576871337622-98d48d4aa53e?q=80&w=600&auto=format&fit=crop",
        "popularity": 9.9,
        "stock": 8,
    },
    {
        "name": "Supreme Corduroy Camp Cap",
        "brand": "Supreme",
        "price": 98.00,
        "description": "Luxe corduroy five-panel camp cap in deep black. Features the signature small box logo patch on the front and a self-strap closure with slide buckle. Ultra-soft hand feel with a structured brim.",
        "category": "Camp Caps",
        "image_url": "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=600&auto=format&fit=crop",
        "popularity": 9.6,
        "stock": 12,
    },
    {
        "name": "Supreme Washed Chino Cap",
        "brand": "Supreme",
        "price": 88.00,
        "description": "Effortlessly vintage. Stone-washed chino twill with a relaxed unstructured crown and embroidered Supreme script logo. Pre-curved brim and adjustable leather strap with brass clasp.",
        "category": "Dad Caps",
        "image_url": "https://images.unsplash.com/photo-1521369909029-2afed882baee?q=80&w=600&auto=format&fit=crop",
        "popularity": 9.3,
        "stock": 15,
    },
    # ── BAPE ─────────────────────────────────────────────────
    {
        "name": "BAPE ABC Camo Cap",
        "brand": "BAPE",
        "price": 145.00,
        "description": "Signature A Bathing Ape ABC camo print in dark tones. Structured six-panel construction with embroidered ape head on the front. Adjustable snapback closure. A staple of Japanese streetwear culture.",
        "category": "Snapbacks",
        "image_url": "https://images.unsplash.com/photo-1534215754734-18e55d13e346?q=80&w=600&auto=format&fit=crop",
        "popularity": 9.8,
        "stock": 10,
    },
    {
        "name": "BAPE Shark Snapback",
        "brand": "BAPE",
        "price": 155.00,
        "description": "Bold shark-face graphic embroidered across the front panel. Premium cotton twill construction with flat brim and classic snap closure. Unmistakable BAPE DNA in every stitch.",
        "category": "Snapbacks",
        "image_url": "https://images.unsplash.com/photo-1575428269791-0e3d22c6b30c?q=80&w=600&auto=format&fit=crop",
        "popularity": 9.5,
        "stock": 9,
    },
    {
        "name": "BAPE College Logo Cap",
        "brand": "BAPE",
        "price": 135.00,
        "description": "Collegiate-style ape-head emblem on a structured black cap. Breathable eyelets and adjustable buckle strap. The perfect fusion of campus style and Harajuku hype.",
        "category": "Dad Caps",
        "image_url": "https://images.unsplash.com/photo-1556306535-0f09a537f0a3?q=80&w=600&auto=format&fit=crop",
        "popularity": 9.2,
        "stock": 14,
    },
    # ── Off-White ────────────────────────────────────────────
    {
        "name": "Off-White Industrial Strap Cap",
        "brand": "Off-White",
        "price": 195.00,
        "description": "Virgil Abloh's industrial aesthetic at its finest. Black cotton canvas with the signature yellow industrial strap and diagonal stripe detailing on the rear panel. Quotation-mark branding on the visor.",
        "category": "Streetwear",
        "image_url": "https://images.unsplash.com/photo-1622434641406-a158123450f9?q=80&w=600&auto=format&fit=crop",
        "popularity": 9.7,
        "stock": 7,
    },
    {
        "name": "Off-White Arrow Logo Snapback",
        "brand": "Off-White",
        "price": 185.00,
        "description": "Bold cross-arrow motif embroidered in white on a matte black structured snapback. Premium cotton blend, flat brim, and tonal snap closure. High-fashion meets street.",
        "category": "Snapbacks",
        "image_url": "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=600&auto=format&fit=crop",
        "popularity": 9.4,
        "stock": 11,
    },
    {
        "name": "Off-White Embroidered Logo Cap",
        "brand": "Off-White",
        "price": 175.00,
        "description": "Minimalist Off-White wordmark embroidered in red on a premium black dad cap. Soft unstructured crown with pre-curved brim and adjustable strap. Understated luxury.",
        "category": "Dad Caps",
        "image_url": "https://images.unsplash.com/photo-1556306535-0f09a537f0a3?q=80&w=600&auto=format&fit=crop",
        "popularity": 9.1,
        "stock": 13,
    },
    # ── Stüssy ───────────────────────────────────────────────
    {
        "name": "Stüssy Stock Logo Cap",
        "brand": "Stüssy",
        "price": 48.00,
        "description": "The classic Stüssy stock logo in bold red embroidery on a black cotton twill dad cap. Unstructured six-panel design with adjustable strap. California streetwear heritage.",
        "category": "Dad Caps",
        "image_url": "https://images.unsplash.com/photo-1521369909029-2afed882baee?q=80&w=600&auto=format&fit=crop",
        "popularity": 9.2,
        "stock": 25,
    },
    {
        "name": "Stüssy Washed Canvas Cap",
        "brand": "Stüssy",
        "price": 52.00,
        "description": "Stone-washed black canvas with the iconic Stüssy script logo in tonal embroidery. Relaxed fit, pre-curved brim, and brass buckle closure. Worn-in from day one.",
        "category": "Dad Caps",
        "image_url": "https://images.unsplash.com/photo-1576871337622-98d48d4aa53e?q=80&w=600&auto=format&fit=crop",
        "popularity": 9.0,
        "stock": 20,
    },
    {
        "name": "Stüssy World Tour Cap",
        "brand": "Stüssy",
        "price": 55.00,
        "description": "Limited World Tour edition with global city names embroidered on the side panels. Black cotton trucker mesh back, curved brim, and snapback closure. Collectible streetwear.",
        "category": "Truckers",
        "image_url": "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=600&auto=format&fit=crop",
        "popularity": 9.1,
        "stock": 18,
    },
    # ── Carhartt WIP ─────────────────────────────────────────
    {
        "name": "Carhartt WIP Madison Logo Cap",
        "brand": "Carhartt WIP",
        "price": 45.00,
        "description": "Workwear-inspired Madison logo embroidered on heavy stone-washed black canvas. Unstructured six-panel crown with pre-curved brim and adjustable strap. Built tough, styled sharp.",
        "category": "Dad Caps",
        "image_url": "https://images.unsplash.com/photo-1534215754734-18e55d13e346?q=80&w=600&auto=format&fit=crop",
        "popularity": 8.9,
        "stock": 30,
    },
    {
        "name": "Carhartt WIP Backley Cap",
        "brand": "Carhartt WIP",
        "price": 42.00,
        "description": "Five-panel Backley cap in garment-dyed black canvas with Carhartt 'C' logo patch. Flat brim, adjustable snap strap, and interior taping for comfort. Utility meets style.",
        "category": "Camp Caps",
        "image_url": "https://images.unsplash.com/photo-1556306535-0f09a537f0a3?q=80&w=600&auto=format&fit=crop",
        "popularity": 8.7,
        "stock": 22,
    },
    {
        "name": "Carhartt WIP Script Cap",
        "brand": "Carhartt WIP",
        "price": 48.00,
        "description": "Clean script logo embroidered on a structured black cotton cap. Classic snapback closure with embossed leather strap option. The everyday essential refined.",
        "category": "Snapbacks",
        "image_url": "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=600&auto=format&fit=crop",
        "popularity": 8.8,
        "stock": 18,
    },
    # ── New Era ──────────────────────────────────────────────
    {
        "name": "New Era 59FIFTY Yankees Cap",
        "brand": "New Era",
        "price": 55.00,
        "description": "The gold standard in fitted headwear. Official MLB 59FIFTY with classic Yankees embroidery in white on deep black. High-crown structured crown, flat brim, and embroidered New Era flag on the side.",
        "category": "Fitted Caps",
        "image_url": "https://images.unsplash.com/photo-1575428269791-0e3d22c6b30c?q=80&w=600&auto=format&fit=crop",
        "popularity": 9.0,
        "stock": 20,
    },
    {
        "name": "New Era 9FORTY Adjustable Cap",
        "brand": "New Era",
        "price": 38.00,
        "description": "Versatile 9FORTY silhouette with pre-curved brim and adjustable strap. Sleek all-black design with tonal New Era flag embroidery. Lightweight, breathable, everyday-ready.",
        "category": "Dad Caps",
        "image_url": "https://images.unsplash.com/photo-1521369909029-2afed882baee?q=80&w=600&auto=format&fit=crop",
        "popularity": 8.8,
        "stock": 28,
    },
    {
        "name": "New Era Chicago Bulls Snapback",
        "brand": "New Era",
        "price": 52.00,
        "description": "Official NBA Chicago Bulls snapback in black with the iconic bull logo embroidered in red and white. Flat brim, structured high crown, and classic snap closure. Game-day essential.",
        "category": "Snapbacks",
        "image_url": "https://images.unsplash.com/photo-1622434641406-a158123450f9?q=80&w=600&auto=format&fit=crop",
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
