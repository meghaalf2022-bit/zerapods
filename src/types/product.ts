export type ProductCategory =
  | 'Earbuds'
  | 'Smartwatches'
  | 'Speakers'
  | 'Chargers'
  | 'Power Banks'
  | 'Accessories';

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  shortDescription: string;
  description: string;
  image: string;
  imageAlt: string;
  finish: string;
  colorOptions: string[];
  featured: boolean;
  isNew: boolean;
  inStock: boolean;
  highlights: string[];
  specs: ProductSpec[];
  dimensions: string;
  inTheBox: string[];
}

export interface CartItem {
  productId: string;
  quantity: number;
  selectedColor: string;
}

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name-asc' | 'newest';
