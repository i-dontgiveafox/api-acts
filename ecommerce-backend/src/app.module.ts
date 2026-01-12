import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductModule } from './product/product.module';
import { CartModule } from './cart/cart.module';
import { OrderModule } from './order/order.module';
import { Product } from './product/product.entity';
import { Cart } from './cart/entities/cart.entity';
import { Order } from './order/order.entity';
import { UserModule } from './user/user.module';
import { AuthModule } from './auth/auth.module';
import { User } from './user/entities/user.entity';
import { CartItem } from './cart/entities/cart_items.entity';



@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: '127.0.0.1',
      port: 3306,
      username: 'root',       // root user
      password: 'password',           // blank kung wala password mo
      database: 'ecommerce',  // database na ginawa mo
      entities: [User, Product, Cart, CartItem, Order],
      synchronize: true,      // auto-create tables (dev only)
    }),
    ProductModule,
    CartModule,
    OrderModule,
    UserModule,
    AuthModule,
  ],
})
export class AppModule {}
