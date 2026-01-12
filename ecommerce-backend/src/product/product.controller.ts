import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { ProductService } from './product.service';
import { Product } from './product.entity';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('products')
@Controller('product')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  // GET /product
  @Get()
  async findAll(): Promise<Product[]> {
    return this.productService.findAll();
  }

  // GET /product/:id
  @Get(':id')
  async findOne(@Param('id') id: number): Promise<Product> {
    return this.productService.findOne(id);
  }

  // POST /product
  @Post()
  async create(@Body() productData: Partial<Product>): Promise<Product> {
    return this.productService.create(productData);
  }

  // PUT /product/:id
  @Put(':id')
  async update(@Param('id') id: number, @Body() productData: Partial<Product>): Promise<Product> {
    return this.productService.update(id, productData);
  }

  // DELETE /product/:id
  @Delete(':id')
  async remove(@Param('id') id: number): Promise<{ message: string }> {
    await this.productService.remove(id);
    return { message: 'Product deleted successfully' };
  }
}
