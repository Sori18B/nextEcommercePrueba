export interface Products {
  id: string;
  name: string;
  description?: string;
  price: number;
  currency: string; // 'MXN'
  stock: number;
  imageUrl?: string;
  active: boolean;
  stripeProductId: string;
  stripePriceId: string;
  createdAt: string;
  updatedAt: string;
  mode: string;
}
