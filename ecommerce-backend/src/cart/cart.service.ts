import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cart } from './entities/cart.entity';
import { CartItem } from './entities/cart_items.entity';

@Injectable()
export class CartService {
  constructor(
    @InjectRepository(Cart)
    private readonly cartRepo: Repository<Cart>,
    @InjectRepository(CartItem)
    private readonly cartItemRepo: Repository<CartItem>,
  ) {}

  /** Get active cart or create one for the user */
  async getOrCreateCart(userId: number): Promise<Cart> {
    let cart = await this.cartRepo.findOne({
      where: { user_id: userId, status: 'active' },
    });

    if (!cart) {
      cart = this.cartRepo.create({ user_id: userId });
      cart = await this.cartRepo.save(cart);
    }

    return cart;
  }

  /** Get all cart items for a user with product info */
  async getCart(userId: number): Promise<CartItem[]> {
    const cart = await this.getOrCreateCart(userId);
    return this.cartItemRepo.find({
      where: { cart_id: cart.id },
      relations: ['product'], // include product details
    });
  }

  /** Add a product to the user's cart */
  async addToCart(userId: number, productId: number, quantity: number): Promise<CartItem[]> {
    const cart = await this.getOrCreateCart(userId);

    const existingItem = await this.cartItemRepo.findOne({
      where: { cart_id: cart.id, product_id: productId },
    });

    if (existingItem) {
      existingItem.quantity += quantity;
      await this.cartItemRepo.save(existingItem);
    } else {
      const newItem = this.cartItemRepo.create({
        cart_id: cart.id,
        product_id: productId,
        quantity,
      });
      await this.cartItemRepo.save(newItem);
    }

    // return updated cart items with product info
    return this.getCart(userId);
  }

  /** Update quantity of a specific cart item */
  async updateItem(itemId: number, quantity: number): Promise<CartItem[]> {
    const item = await this.cartItemRepo.findOne({ where: { id: itemId } });
    if (!item) throw new NotFoundException('Cart item not found');

    item.quantity = quantity;
    await this.cartItemRepo.save(item);

    // Get userId from cart for getCart()
    const cart = await this.cartRepo.findOne({ where: { id: item.cart_id } });
    if (!cart) throw new NotFoundException('Cart not found');

    return this.getCart(cart.user_id);
  }

  /** Remove a specific item from cart */
  async removeItem(itemId: number): Promise<CartItem[]> {
    const item = await this.cartItemRepo.findOne({ where: { id: itemId } });
    if (!item) throw new NotFoundException('Cart item not found');

    await this.cartItemRepo.delete(itemId);

    const cart = await this.cartRepo.findOne({ where: { id: item.cart_id } });
    if (!cart) throw new NotFoundException('Cart not found');

    return this.getCart(cart.user_id);
  }

  /** Clear all items from a user's cart */
  async clearCart(userId: number): Promise<void> {
    const cart = await this.getOrCreateCart(userId);
    await this.cartItemRepo.delete({ cart_id: cart.id });
  }
}
