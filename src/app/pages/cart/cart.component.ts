import { Component, OnInit } from '@angular/core';                 // Component + hook
import { CommonModule } from '@angular/common';                     // Common directives
import { Observable } from 'rxjs';                                  // Observable type
import { CartItem } from '../../core/models/cart-item';             // Cart item interface
import { CartService } from '../../core/services/cart.service';     // Cart service
import { CartSummaryComponent } from '../../components/cart-summary/cart-summary.component'; // Cart summary
import { Router } from '@angular/router';                           // Router

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, CartSummaryComponent],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.scss']
})
export class CartComponent implements OnInit {
  cart$!: Observable<CartItem[]>;                                  // Cart stream
  cartItems$!: Observable<CartItem[]>;                              // Cart items for checking

  constructor(
    private readonly cartService: CartService,                      // Inject cart service
    private readonly router: Router                                 // Inject router
  ) {}

  ngOnInit(): void {                                                // Hook
    this.cart$ = this.cartService.cart$();                          // Bind stream
    this.cartItems$ = this.cartService.cart$();                     // Bind items stream
  }

  clear(): void {                                                   // Clear cart
    this.cartService.clear();                                       // Call service
  }

  checkout(): void {                                                // Navigate to checkout
    this.router.navigate(['/checkout']);                            // Route to checkout
  }

  update(productId: number, quantity: number): void {               // Update quantity
    this.cartService.updateQuantity(productId, quantity);           // Call service
  }
}
