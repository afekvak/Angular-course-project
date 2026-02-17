import { Routes } from '@angular/router';                       // Routes type
import { HomeComponent } from './pages/home/home.component';    // Home page
import { ProductsComponent } from './pages/products/products.component'; // Products page
import { ProductDetailsComponent } from './pages/product-details/product-details.component'; // Details page
import { CartComponent } from './pages/cart/cart.component';    // Cart page
import { CheckoutComponent } from './pages/checkout/checkout.component'; // Checkout page

export const routes: Routes = [
  { path: '', component: HomeComponent },                       // /
  { path: 'products', component: ProductsComponent },           // /products
  { path: 'products/:id', component: ProductDetailsComponent }, // /products/1
  { path: 'cart', component: CartComponent },                   // /cart
  { path: 'checkout', component: CheckoutComponent },           // /checkout
  { path: '**', redirectTo: '' }                                // fallback
];
