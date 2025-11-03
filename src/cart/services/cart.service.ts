import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cart, CartItem, CartStatus } from '../models';
import { PutCartPayload } from 'src/order/type';

@Injectable()
export class CartService {
  constructor(
    @InjectRepository(Cart)
    private cartRepository: Repository<Cart>,
    @InjectRepository(CartItem)
    private cartItemRepository: Repository<CartItem>,
  ) {}

  async findByUserId(userId: string): Promise<Cart | null> {
    return this.cartRepository.findOne({
      where: { userId, status: CartStatus.OPEN },
      relations: ['items'],
    });
  }

  async createByUserId(userId: string): Promise<Cart> {
    const cart = this.cartRepository.create({
      userId,
      status: CartStatus.OPEN,
    });
    return this.cartRepository.save(cart);
  }

  async findOrCreateByUserId(userId: string): Promise<Cart> {
    let cart = await this.findByUserId(userId);
    if (!cart) {
      cart = await this.createByUserId(userId);
    }
    return cart;
  }

  async updateByUserId(userId: string, payload: PutCartPayload): Promise<Cart> {
    const cart = await this.findOrCreateByUserId(userId);
    
    let cartItem = await this.cartItemRepository.findOne({
      where: { cartId: cart.id, productId: payload.product.id },
    });

    if (cartItem) {
      if (payload.count === 0) {
        await this.cartItemRepository.remove(cartItem);
      } else {
        cartItem.count = payload.count;
        await this.cartItemRepository.save(cartItem);
      }
    } else if (payload.count > 0) {
      cartItem = this.cartItemRepository.create({
        cartId: cart.id,
        productId: payload.product.id,
        count: payload.count,
      });
      await this.cartItemRepository.save(cartItem);
    }

    return this.cartRepository.findOne({
      where: { id: cart.id },
      relations: ['items'],
    });
  }

  async removeByUserId(userId: string): Promise<void> {
    const cart = await this.findByUserId(userId);
    if (cart) {
      await this.cartRepository.remove(cart);
    }
  }

  async updateCartStatus(cartId: string, status: CartStatus): Promise<Cart> {
    await this.cartRepository.update(cartId, { status });
    return this.cartRepository.findOne({
      where: { id: cartId },
      relations: ['items'],
    });
  }
}
