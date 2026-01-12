import { CartItem } from './cart_items.entity';
export declare class Cart {
    id: number;
    user_id: number;
    status: 'active' | 'checked_out';
    items: CartItem[];
    created_at: Date;
    updated_at: Date;
}
