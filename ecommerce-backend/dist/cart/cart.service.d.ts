import { Repository } from 'typeorm';
import { Cart } from './entities/cart.entity';
import { CartItem } from './entities/cart_items.entity';
export declare class CartService {
    private readonly cartRepo;
    private readonly cartItemRepo;
    constructor(cartRepo: Repository<Cart>, cartItemRepo: Repository<CartItem>);
    getOrCreateCart(userId: number): Promise<Cart>;
    getCart(userId: number): Promise<CartItem[]>;
    addToCart(userId: number, productId: number, quantity: number): Promise<CartItem[]>;
    updateItem(itemId: number, quantity: number): Promise<CartItem[]>;
    removeItem(itemId: number): Promise<CartItem[]>;
    clearCart(userId: number): Promise<void>;
}
