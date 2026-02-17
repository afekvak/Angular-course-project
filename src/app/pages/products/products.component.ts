import { Component, OnInit } from '@angular/core';                      // Component + hook
import { BehaviorSubject, combineLatest, map, Observable } from 'rxjs'; // RxJS tools
import { FormsModule } from '@angular/forms';                           // ngModel
import { CommonModule } from '@angular/common';                         // ngIf/ngFor
import { Product } from '../../core/models/product';                    // Product interface
import { ProductService } from '../../core/services/product.service';   // Product service
import { CartService } from '../../core/services/cart.service';         // Cart service
import { NotificationService } from '../../core/services/notification.service'; // Notifications
import { ProductListComponent } from '../../components/product-list/product-list.component'; // ✅ import child

type SortKey = 'name' | 'price-asc' | 'price-desc' | 'rating' | 'category' | 'in-stock';
type CategoryFilter = 'all' | 'Graphics Cards' | 'Processors' | 'Memory' | 'Motherboards' | 'Storage' | 'Power Supplies' | 'Cooling' | 'Cases';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule, ProductListComponent],           // ✅ include child here
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.scss']
})
export class ProductsComponent implements OnInit {
  searchText = '';
  sortKey: SortKey = 'name';
  categoryFilter: CategoryFilter = 'all';
  categories: CategoryFilter[] = ['all', 'Graphics Cards', 'Processors', 'Memory', 'Motherboards', 'Storage', 'Power Supplies', 'Cooling', 'Cases'];

  private readonly searchSubject = new BehaviorSubject<string>('');
  private readonly sortSubject = new BehaviorSubject<SortKey>('name');
  private readonly categorySubject = new BehaviorSubject<CategoryFilter>('all');

  productsView$!: Observable<Product[]>;

  constructor(
    private readonly productService: ProductService,
    private readonly cartService: CartService,
    private readonly notificationService: NotificationService
  ) {}

  ngOnInit(): void {
    const products$ = this.productService.getProducts$();

    this.productsView$ = combineLatest([products$, this.searchSubject, this.sortSubject, this.categorySubject]).pipe(
      map(([products, search, sort, category]) => {
        const s = search.trim().toLowerCase();

        let filtered = products.filter(p =>
          p.name.toLowerCase().includes(s) || p.category.toLowerCase().includes(s)
        );

        if (category !== 'all') {
          filtered = filtered.filter(p => p.category === category);
        }

        const sorted = [...filtered].sort((a, b) => {
          if (sort === 'name') return a.name.localeCompare(b.name);
          if (sort === 'price-asc') return a.price - b.price;
          if (sort === 'price-desc') return b.price - a.price;
          if (sort === 'rating') return b.rating - a.rating;
          if (sort === 'category') return a.category.localeCompare(b.category);
          if (sort === 'in-stock') return b.inStock ? 1 : -1;
          return 0;
        });

        return sorted;
      })
    );
  }

  onSearchChange(value: string): void {
    this.searchSubject.next(value);
  }

  onSortChange(value: SortKey): void {
    this.sortSubject.next(value);
  }

  onCategoryChange(value: CategoryFilter): void {
    this.categorySubject.next(value);
  }

  onAddToCart(product: Product): void {
    this.cartService.addToCart(product);
    this.notificationService.success(`${product.name} added to cart!`);
  }
}
