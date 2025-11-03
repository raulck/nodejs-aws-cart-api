// TypeORM Entities
export { Cart, CartStatus } from './cart.entity';
export { CartItem } from './cart-item.entity';

// API Types
export type Product = {
  id: string;
  title: string;
  description: string;
  price: number;
};
