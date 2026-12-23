import productsData from '@/data/products.json';
import type { Product } from '@/types';

const categories: Product['category'][] = ['lighting', 'drinkware', 'home', 'tech', 'plants'];

function isProductCategory(value: unknown): value is Product['category'] {
  return categories.some((category) => category === value);
}

function isProduct(value: unknown): value is Product {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }

  return (
    'id' in value &&
    typeof value.id === 'number' &&
    'title' in value &&
    typeof value.title === 'string' &&
    'description' in value &&
    typeof value.description === 'string' &&
    'price' in value &&
    typeof value.price === 'number' &&
    Number.isFinite(value.price) &&
    'category' in value &&
    isProductCategory(value.category) &&
    'image' in value &&
    typeof value.image === 'string' &&
    'imageAlt' in value &&
    typeof value.imageAlt === 'string'
  );
}

const rawProducts: unknown = productsData;

if (!Array.isArray(rawProducts)) {
  throw new TypeError('Invalid product catalog data.');
}

const productEntries: unknown[] = rawProducts;
const validProducts = productEntries.filter((entry) => isProduct(entry));

if (validProducts.length !== productEntries.length) {
  throw new TypeError('Invalid product catalog data.');
}

const products: Product[] = validProducts;

export { products };
