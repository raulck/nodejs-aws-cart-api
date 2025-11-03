import { CartItem, Product } from '../models';

// For TypeORM CartItem entities (productId only)
export function calculateCartTotal(items: CartItem[], products?: Product[]): number {
  if (!items.length) return 0;
  
  // If we have product details, calculate with prices
  if (products && products.length) {
    return items.reduce((acc: number, item: CartItem) => {
      const product = products.find(p => p.id === item.productId);
      const price = product?.price || 0;
      return acc + (price * item.count);
    }, 0);
  }
  
  // Fallback: return count only (price needs to be fetched separately)
  return items.reduce((acc: number, item: CartItem) => acc + item.count, 0);
}

// For legacy API responses with embedded product data
export function calculateCartTotalLegacy(items: Array<{product: Product, count: number}>): number {
  return items.length
    ? items.reduce((acc: number, { product: { price }, count }) => {
        return (acc += price * count);
      }, 0)
    : 0;
}
