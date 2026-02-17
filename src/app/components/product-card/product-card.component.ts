import { Component, EventEmitter, Input, Output } from '@angular/core'; // Inputs Outputs
import { CommonModule } from '@angular/common';                          // Common directives
import { RouterLink } from '@angular/router';                           // RouterLink directive
import { Product } from '../../core/models/product';                    // Product interface

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.scss']
})
export class ProductCardComponent {
  @Input() product!: Product;                                          // Parent -> child
  @Output() add = new EventEmitter<Product>();                          // Child -> parent

  onAdd(): void {                                                       // Click handler
    this.add.emit(this.product);                                        // Emit product
  }
}
