// order.controller.ts
import { Controller, Get, Post, Body, Query } from '@nestjs/common';
import { OrderService } from './order.service';
import { Order } from './order.entity';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('orders')
@Controller('orders')
export class OrderController {
  constructor(private readonly orderService: OrderService) {}

  @Get()
  async getOrders(@Query('userId') userId?: number): Promise<Order[]> {
    if (userId) {
      return this.orderService.findByUserId(userId);
    }
    return this.orderService.findAll();
  }

  
  @Post()
  async createOrder(@Body() body: any): Promise<Order> {
    return this.orderService.createOrder(body);
  }
}
