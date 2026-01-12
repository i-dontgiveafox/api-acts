import { CartItem } from '../cart/entities/cart_items.entity';
import { User } from '../user/entities/user.entity';
export declare class Order {
    id: number;
    user: User;
    user_id: number;
    items: CartItem[];
    total: number;
    status: string;
    createdAt: Date;
}
