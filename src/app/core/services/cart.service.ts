import { Injectable } from '@angular/core';                           // Injectable decorator
import { BehaviorSubject, Observable } from 'rxjs';                   // RxJS store
import { CartItem } from '../models/cart-item';                       // CartItem interface
import { Product } from '../models/product';                          // Product interface

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private readonly cartSubject = new BehaviorSubject<CartItem[]>([]); // Cart store

  cart$(): Observable<CartItem[]> {                                   // Public observable
    return this.cartSubject.asObservable();                            // Return stream
  }

  addToCart(product: Product): void {                                 // Add item to cart
    const current = this.cartSubject.getValue();                       // Get current cart
    const existing = current.find(ci => ci.product.id === product.id); // Find existing

    if (existing) {                                                    // If exists
      existing.quantity = existing.quantity + 1;                       // Increase quantity
      this.cartSubject.next([...current]);                             // Emit updated array
      return;                                                          // Exit
    }

    this.cartSubject.next([...current, { product, quantity: 1 }]);     // Add new item
  }

  updateQuantity(productId: number, quantity: number): void {          // Update quantity
    const current = this.cartSubject.getValue();                       // Read cart
    const updated = current                                            // Build updated cart
      .map(ci => ci.product.id === productId ? { ...ci, quantity } : ci)
      .filter(ci => ci.quantity > 0);                                  // Remove zeros

    this.cartSubject.next(updated);                                     // Emit
  }

  clear(): void {                                                     // Clear cart
    this.cartSubject.next([]);                                         // Emit empty cart
  }
}
