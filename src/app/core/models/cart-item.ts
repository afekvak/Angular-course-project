import { Product } from './product';             // Import Product type

export interface CartItem {                      // Cart item interface
  product: Product;                              // The product
  quantity: number;                              // Quantity in cart
}
