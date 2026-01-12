import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order } from './order.entity';
import { Cart } from '../cart/entities/cart.entity';
import { CartItem } from '../cart/entities/cart_items.entity';
import { Product } from '../product/product.entity';

@Injectable()
export class OrderService {
  constructor(
    @InjectRepository(Order)
    private orderRepo: Repository<Order>,

    @InjectRepository(Cart)
    private cartRepo: Repository<Cart>,

    @InjectRepository(CartItem)
    private cartItemRepo: Repository<CartItem>,

    @InjectRepository(Product)
    private productRepo: Repository<Product>,
  ) {}

  // Fetch all orders
  async findAll(): Promise<Order[]> {
    return this.orderRepo.find({
      relations: ['items', 'items.product'], // include cart items and product info
    });
  }

  // Fetch orders for a specific user
  async findByUserId(userId: number): Promise<Order[]> {
    const orders = await this.orderRepo.find({
      where: { user_id: userId },
      relations: ['items', 'items.product'], // include cart items and product info
    });

    if (!orders.length) {
      throw new NotFoundException(`No orders found for user ID ${userId}`);
    }

    return orders;
  }

  /**
   * Create order from user's active cart
   */
  async createOrder(userId: number): Promise<Order> {
    // 1️⃣ Find active cart
    const cart = await this.cartRepo.findOne({
      where: { user_id: userId, status: 'active' },
    });

    if (!cart) {
      throw new NotFoundException('No active cart found');
    }

    // 2️⃣ Get cart items
    const cartItems = await this.cartItemRepo.find({
      where: { cart_id: cart.id },
      relations: ['product'], // include product for price/stock info
    });

    if (!cartItems.length) {
      throw new NotFoundException('Cart is empty');
    }

    let total = 0;

    // 3️⃣ Process each cart item
    for (const item of cartItems) {
      const product = item.product;

      if (!product) {
        throw new NotFoundException(
          `Product not found (ID: ${item.product_id})`,
        );
      }

      if (product.stock < item.quantity) {
        throw new NotFoundException(
          `Not enough stock for ${product.name}`,
        );
      }

      total += product.price * item.quantity;

      // Deduct stock
      product.stock -= item.quantity;
      await this.productRepo.save(product);
    }

    // 4️⃣ Save order
    const order = this.orderRepo.create({
      user_id: userId,
      total,
    });

    const savedOrder = await this.orderRepo.save(order);

    // 5️⃣ Assign cart items to order
    for (const item of cartItems) {
      item.order = savedOrder; // link the cart item to the order
      await this.cartItemRepo.save(item);
    }

    // 6️⃣ Mark cart as checked out
    cart.status = 'checked_out';
    await this.cartRepo.save(cart);

    return savedOrder;
  }
}
