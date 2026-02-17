import { Component, OnInit } from '@angular/core';                    // Component + hook
import { CommonModule } from '@angular/common';                        // Common directives
import { ActivatedRoute } from '@angular/router';                     // Read route params
import { Product } from '../../core/models/product';                  // Product interface
import { ProductService } from '../../core/services/product.service'; // Product service
import { CartService } from '../../core/services/cart.service';       // Cart service
import { NotificationService } from '../../core/services/notification.service'; // Notifications

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-details.component.html',
  styleUrls: ['./product-details.component.scss']
})
export class ProductDetailsComponent implements OnInit {
  product?: Product;                                                   // Selected product

  constructor(
    private readonly route: ActivatedRoute,                            // Route params
    private readonly productService: ProductService,                   // Products
    private readonly cartService: CartService,                         // Cart
    private readonly notificationService: NotificationService         // Notifications
  ) {}

  ngOnInit(): void {                                                    // Hook
    const id = Number(this.route.snapshot.paramMap.get('id'));          // Read id param
    this.product = this.productService.getById(id);                     // Find product
  }

  add(): void {                                                         // Add to cart
    if (this.product) {
      this.cartService.addToCart(this.product);                         // Guard + add
      this.notificationService.success(`${this.product.name} added to cart!`);
    }
  }
}
