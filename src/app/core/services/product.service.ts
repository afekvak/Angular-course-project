import { Injectable } from '@angular/core';                          // Injectable decorator
import { BehaviorSubject, Observable } from 'rxjs';                  // RxJS store
import { Product } from '../models/product';                         // Product interface

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private readonly productsSubject = new BehaviorSubject<Product[]>([ // Store initial products
    { id: 1, name: 'RTX 4080 Graphics Card', price: 1199.99, rating: 4.8, category: 'Graphics Cards', imageUrl: 'https://loremflickr.com/400/300/gpu?random=1', inStock: true },
    { id: 2, name: 'Intel Core i9-13900K', price: 689.99, rating: 4.9, category: 'Processors', imageUrl: 'https://loremflickr.com/400/300/cpu?random=2', inStock: true },
    { id: 3, name: 'DDR5 32GB RAM Kit', price: 249.99, rating: 4.6, category: 'Memory', imageUrl: 'https://loremflickr.com/400/300/memory?random=3', inStock: true },
    { id: 4, name: 'ASUS ROG STRIX Z790 Motherboard', price: 389.99, rating: 4.7, category: 'Motherboards', imageUrl: 'https://loremflickr.com/400/300/motherboard?random=4', inStock: true },
    { id: 5, name: 'Samsung 990 Pro 2TB SSD', price: 199.99, rating: 4.8, category: 'Storage', imageUrl: 'https://loremflickr.com/400/300/ssd?random=5', inStock: true },
    { id: 6, name: 'Corsair 1000W Gold PSU', price: 179.99, rating: 4.7, category: 'Power Supplies', imageUrl: 'https://loremflickr.com/400/300/power?random=6', inStock: true },
    { id: 7, name: 'Noctua NH-D15 CPU Cooler', price: 99.99, rating: 4.9, category: 'Cooling', imageUrl: 'https://loremflickr.com/400/300/cooler?random=7', inStock: true },
    { id: 8, name: 'Lian Li LANCOOL 3 Case', price: 129.99, rating: 4.5, category: 'Cases', imageUrl: 'https://loremflickr.com/400/300/case?random=8', inStock: false },
    { id: 9, name: 'RTX 4070 Graphics Card', price: 599.99, rating: 4.7, category: 'Graphics Cards', imageUrl: 'https://loremflickr.com/400/300/gpu?random=9', inStock: true },
    { id: 10, name: 'AMD Ryzen 9 7950X', price: 699.99, rating: 4.8, category: 'Processors', imageUrl: 'https://loremflickr.com/400/300/cpu?random=10', inStock: true },
    { id: 11, name: 'MSI RTX 4060 Ti', price: 449.99, rating: 4.6, category: 'Graphics Cards', imageUrl: 'https://loremflickr.com/400/300/gpu?random=11', inStock: true },
    { id: 12, name: 'Intel Core i7-13700K', price: 419.99, rating: 4.8, category: 'Processors', imageUrl: 'https://loremflickr.com/400/300/cpu?random=12', inStock: true },
    { id: 13, name: 'Corsair Vengeance 32GB DDR5', price: 279.99, rating: 4.7, category: 'Memory', imageUrl: 'https://loremflickr.com/400/300/memory?random=13', inStock: true },
    { id: 14, name: 'GIGABYTE Z790 MASTER', price: 349.99, rating: 4.6, category: 'Motherboards', imageUrl: 'https://loremflickr.com/400/300/motherboard?random=14', inStock: true },
    { id: 15, name: 'WD Black SN850X 1TB', price: 119.99, rating: 4.7, category: 'Storage', imageUrl: 'https://loremflickr.com/400/300/ssd?random=15', inStock: true },
    { id: 16, name: 'EVGA 850W Gold PSU', price: 149.99, rating: 4.5, category: 'Power Supplies', imageUrl: 'https://loremflickr.com/400/300/power?random=16', inStock: true },
    { id: 17, name: 'be quiet! Dark Rock Pro 4', price: 89.99, rating: 4.8, category: 'Cooling', imageUrl: 'https://loremflickr.com/400/300/cooler?random=17', inStock: true },
    { id: 18, name: 'Fractal Design North', price: 139.99, rating: 4.6, category: 'Cases', imageUrl: 'https://loremflickr.com/400/300/case?random=18', inStock: true },
    { id: 19, name: 'RTX 4090 Super', price: 1799.99, rating: 4.9, category: 'Graphics Cards', imageUrl: 'https://loremflickr.com/400/300/gpu?random=19', inStock: false },
    { id: 20, name: 'AMD Ryzen 7 7700X', price: 329.99, rating: 4.7, category: 'Processors', imageUrl: 'https://loremflickr.com/400/300/cpu?random=20', inStock: true },
    { id: 21, name: 'Kingston FURY 64GB DDR5', price: 399.99, rating: 4.6, category: 'Memory', imageUrl: 'https://loremflickr.com/400/300/memory?random=21', inStock: true },
    { id: 22, name: 'ASRock X870E Taichi', price: 549.99, rating: 4.8, category: 'Motherboards', imageUrl: 'https://loremflickr.com/400/300/motherboard?random=22', inStock: true },
    { id: 23, name: 'SK Hynix Platinum P41 2TB', price: 189.99, rating: 4.7, category: 'Storage', imageUrl: 'https://loremflickr.com/400/300/ssd?random=23', inStock: true },
    { id: 24, name: 'Seasonic 1200W Platinum', price: 229.99, rating: 4.9, category: 'Power Supplies', imageUrl: 'https://loremflickr.com/400/300/power?random=24', inStock: true },
    { id: 25, name: 'Arctic Liquid Freezer II 360', price: 129.99, rating: 4.8, category: 'Cooling', imageUrl: 'https://loremflickr.com/400/300/cooler?random=25', inStock: true },
    { id: 26, name: 'Corsair iCUE 4000 RGB', price: 159.99, rating: 4.7, category: 'Cases', imageUrl: 'https://loremflickr.com/400/300/case?random=26', inStock: true },
    { id: 27, name: 'RTX 4060 Graphics Card', price: 299.99, rating: 4.5, category: 'Graphics Cards', imageUrl: 'https://loremflickr.com/400/300/gpu?random=27', inStock: true },
    { id: 28, name: 'Intel Core i5-13600K', price: 289.99, rating: 4.6, category: 'Processors', imageUrl: 'https://loremflickr.com/400/300/cpu?random=28', inStock: true },
    { id: 29, name: 'G.Skill Trident Z5 32GB', price: 259.99, rating: 4.7, category: 'Memory', imageUrl: 'https://loremflickr.com/400/300/memory?random=29', inStock: true },
    { id: 30, name: 'MSI MPG B850E Edge WiFi', price: 299.99, rating: 4.6, category: 'Motherboards', imageUrl: 'https://loremflickr.com/400/300/motherboard?random=30', inStock: true }
  ]);

  getProducts$(): Observable<Product[]> {                              // Public observable
    return this.productsSubject.asObservable();                        // Return stream
  }

  getById(id: number): Product | undefined {                           // Find by id
    return this.productsSubject.getValue().find(p => p.id === id);     // Locate product
  }
}
