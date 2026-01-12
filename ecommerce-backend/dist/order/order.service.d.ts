import { Repository } from 'typeorm';
import { Order } from './order.entity';
import { Cart } from '../cart/entities/cart.entity';
import { CartItem } from '../cart/entities/cart_items.entity';
import { Product } from '../product/product.entity';
export declare class OrderService {
    private orderRepo;
    private cartRepo;
    private cartItemRepo;
    private productRepo;
    constructor(orderRepo: Repository<Order>, cartRepo: Repository<Cart>, cartItemRepo: Repository<CartItem>, productRepo: Repository<Product>);
    findAll(): Promise<Order[]>;
    findByUserId(userId: number): Promise<Order[]>;
    createOrder(userId: number): Promise<Order>;
}
