interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  category: 'lighting' | 'drinkware' | 'home' | 'tech' | 'plants';
  image: string;
  imageAlt: string;
}

interface CartItem {
  productId: Product['id'];
  quantity: number;
}

export type { CartItem, Product };
