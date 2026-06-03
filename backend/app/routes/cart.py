from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from backend.app.database import get_db
from backend.app.models import CartItem, Product, User
from backend.app.schemas import CartItemResponse, CartSummaryResponse, CartItemCreate, CartItemUpdate
from backend.app.auth_utils import get_current_user

router = APIRouter(prefix="/api/cart", tags=["cart"])

@router.get("", response_model=CartSummaryResponse)
def get_cart(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    cart_items = db.query(CartItem).filter(CartItem.user_id == current_user.id).all()
    
    subtotal = 0.0
    total_items = 0
    
    for item in cart_items:
        # Load related product
        product = db.query(Product).filter(Product.id == item.product_id).first()
        if product:
            subtotal += product.price * item.quantity
            total_items += item.quantity
            item.product = product # Assign product object for serialization
            
    return {
        "items": cart_items,
        "subtotal": subtotal,
        "total_items": total_items
    }

@router.post("", response_model=CartItemResponse, status_code=status.HTTP_201_CREATED)
def add_to_cart(
    cart_in: CartItemCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    # Verify product exists
    product = db.query(Product).filter(Product.id == cart_in.product_id).first()
    if not product:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"Product with ID {cart_in.product_id} not found."
        )
        
    # Check if item is already in user's cart
    existing_item = db.query(CartItem).filter(
        CartItem.user_id == current_user.id,
        CartItem.product_id == cart_in.product_id
    ).first()
    
    if existing_item:
        existing_item.quantity += cart_in.quantity
        db.commit()
        db.refresh(existing_item)
        existing_item.product = product
        return existing_item
    else:
        new_item = CartItem(
            user_id=current_user.id,
            product_id=cart_in.product_id,
            quantity=cart_in.quantity
        )
        db.add(new_item)
        db.commit()
        db.refresh(new_item)
        new_item.product = product
        return new_item

@router.put("/{cart_item_id}", response_model=CartItemResponse)
def update_cart_item(
    cart_item_id: int,
    cart_update: CartItemUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    cart_item = db.query(CartItem).filter(
        CartItem.id == cart_item_id,
        CartItem.user_id == current_user.id
    ).first()
    
    if not cart_item:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Cart item not found"
        )
        
    cart_item.quantity = cart_update.quantity
    db.commit()
    db.refresh(cart_item)
    
    # Load and attach product
    product = db.query(Product).filter(Product.id == cart_item.product_id).first()
    cart_item.product = product
    
    return cart_item

@router.delete("/{cart_item_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_cart_item(
    cart_item_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    cart_item = db.query(CartItem).filter(
        CartItem.id == cart_item_id,
        CartItem.user_id == current_user.id
    ).first()
    
    if not cart_item:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Cart item not found"
        )
        
    db.delete(cart_item)
    db.commit()
    return None

@router.post("/clear", status_code=status.HTTP_200_OK)
def clear_cart(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    db.query(CartItem).filter(CartItem.user_id == current_user.id).delete()
    db.commit()
    return {"message": "Cart cleared successfully"}
