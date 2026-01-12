import { Cart } from './cart.entity';
import { Order } from '../../order/order.entity';
import { Product } from '../../product/product.entity';
export declare class CartItem {
    id: number;
    cart_id: number;
    product_id: number;
    quantity: number;
    product: Product;
    cart: Cart;
    order?: Order;
    created_at: Date;
    updated_at: Date;
}
