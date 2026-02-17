import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { CartItem } from '../../core/models/cart-item';
import { CartService } from '../../core/services/cart.service';
import { NotificationService } from '../../core/services/notification.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.scss']
})
export class CheckoutComponent implements OnInit {
  cart$!: Observable<CartItem[]>;
  cartItems: CartItem[] = [];
  total = 0;

  // Form data
  firstName = '';
  lastName = '';
  email = '';
  phone = '';
  address = '';
  city = '';
  zipCode = '';
  cardName = '';
  cardNumber = '';
  cardExpiry = '';
  cardCVC = '';

  isProcessing = false;

  constructor(
    private readonly cartService: CartService,
    private readonly notificationService: NotificationService,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    this.cart$ = this.cartService.cart$();
    this.cartService.cart$().subscribe(items => {
      this.cartItems = items;
      this.total = items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    });
  }

  processPayment(): void {
    // Validate form
    if (!this.firstName || !this.lastName || !this.email || !this.address || !this.city || !this.zipCode) {
      this.notificationService.error('Please fill in all shipping details');
      return;
    }

    if (!this.cardNumber || !this.cardExpiry || !this.cardCVC) {
      this.notificationService.error('Please enter valid payment information');
      return;
    }

    this.isProcessing = true;

    // Simulate payment processing
    setTimeout(() => {
      this.isProcessing = false;
      this.cartService.clear();
      this.notificationService.success('Order placed successfully! Thank you for your purchase.');
      this.router.navigate(['/']);
    }, 2000);
  }

  goBack(): void {
    this.router.navigate(['/cart']);
  }
}
