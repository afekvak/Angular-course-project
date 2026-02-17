export interface Product {                       // Product interface
  id: number;                                    // Unique id
  name: string;                                  // Display name
  price: number;                                 // Price in USD
  rating: number;                                // Rating 1-5
  category: string;                              // Category label
  imageUrl: string;                              // Image url
  inStock: boolean;                              // Stock status
}
