import { Component, EventEmitter, Input, Output } from '@angular/core'; // Inputs Outputs
import { CommonModule } from '@angular/common';                            // Common directives
import { FormsModule } from '@angular/forms';                              // ngModel
import { CartItem } from '../../core/models/cart-item';                 // Cart item interface

@Component({
  selector: 'app-cart-summary',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './cart-summary.component.html',
  styleUrls: ['./cart-summary.component.scss']
})
export class CartSummaryComponent {
  @Input() cart: CartItem[] | null = null;                              // Parent -> child

  @Output() quantityChange = new EventEmitter<{ productId: number; quantity: number }>(); // Child -> parent

  total(): number {                                                     // Calculate total
    if (!this.cart) return 0;                                            // Null guard
    return this.cart.reduce((sum, ci) => sum + (ci.product.price * ci.quantity), 0); // Sum
  }

  onQty(productId: number, value: string): void {                       // ngModelChange handler
    const qty = Number(value);                                           // Convert to number
    this.quantityChange.emit({ productId, quantity: qty });              // Emit update
  }
}
