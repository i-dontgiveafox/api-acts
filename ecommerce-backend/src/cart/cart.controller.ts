// cart.controller.ts
import { Controller, Get, Post, Patch, Delete, Param, Body, Query } from '@nestjs/common'; // ✅ added Query
import { CartService } from './cart.service';

@Controller('cart')
export class CartController {
  constructor(private readonly cartService: CartService) {}

  // Get cart for a specific user
  @Get()
  getCart(@Query('userId') userId: number) {
    return this.cartService.getCart(userId);
  }

  // Add item to cart
  @Post('add')
  addToCart(@Body() body: { userId: number; productId: number; qty: number }) {
    return this.cartService.addToCart(body.userId, body.productId, body.qty);
  }

  // Update item quantity
  @Patch('item/:id')
  updateItem(@Param('id') itemId: number, @Body() body: { qty: number }) {
    return this.cartService.updateItem(itemId, body.qty);
  }

  // Remove an item
  @Delete('item/:id')
  removeItem(@Param('id') itemId: number) {
    return this.cartService.removeItem(itemId);
  }
}
