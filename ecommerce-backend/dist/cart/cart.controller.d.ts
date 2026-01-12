import { CartService } from './cart.service';
export declare class CartController {
    private readonly cartService;
    constructor(cartService: CartService);
    getCart(userId: number): Promise<import("./entities/cart_items.entity").CartItem[]>;
    addToCart(body: {
        userId: number;
        productId: number;
        qty: number;
    }): Promise<import("./entities/cart_items.entity").CartItem[]>;
    updateItem(itemId: number, body: {
        qty: number;
    }): Promise<import("./entities/cart_items.entity").CartItem[]>;
    removeItem(itemId: number): Promise<import("./entities/cart_items.entity").CartItem[]>;
}
