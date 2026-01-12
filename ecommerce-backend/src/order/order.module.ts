import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrderService } from './order.service';
import { OrderController } from './order.controller';
import { Order } from './order.entity';
import { Cart } from '../cart/entities/cart.entity';
import { Product } from '../product/product.entity';
import { CartItem } from '../cart/entities/cart_items.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Order, Cart, CartItem, Product]),
  ],
  controllers: [OrderController],
  providers: [OrderService],
})
export class OrderModule {}
