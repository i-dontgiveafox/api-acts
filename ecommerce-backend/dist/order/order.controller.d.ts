import { OrderService } from './order.service';
import { Order } from './order.entity';
export declare class OrderController {
    private readonly orderService;
    constructor(orderService: OrderService);
    getOrders(userId?: number): Promise<Order[]>;
    createOrder(body: any): Promise<Order>;
}
