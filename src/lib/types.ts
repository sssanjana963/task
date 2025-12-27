export const categories = [
  'Furniture',
  'Fashion',
  'Electronics and Home Appliances',
] as const;

export type Category = (typeof categories)[number];

export interface Product {
  id: string;
  name: string;
  price: number;
  category: Category;
  discount: number;
  discountedAmount: number;
  finalPrice: number;
}
