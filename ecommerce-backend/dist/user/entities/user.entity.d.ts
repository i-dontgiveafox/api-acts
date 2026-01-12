import { Order } from '../../order/order.entity';
export declare class User {
    id: number;
    name: string;
    email: string;
    password: string;
    phone: string;
    address: string;
    orders: Order[];
}
