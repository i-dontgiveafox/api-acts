"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const order_entity_1 = require("./order.entity");
const cart_entity_1 = require("../cart/entities/cart.entity");
const cart_items_entity_1 = require("../cart/entities/cart_items.entity");
const product_entity_1 = require("../product/product.entity");
let OrderService = class OrderService {
    orderRepo;
    cartRepo;
    cartItemRepo;
    productRepo;
    constructor(orderRepo, cartRepo, cartItemRepo, productRepo) {
        this.orderRepo = orderRepo;
        this.cartRepo = cartRepo;
        this.cartItemRepo = cartItemRepo;
        this.productRepo = productRepo;
    }
    async findAll() {
        return this.orderRepo.find({
            relations: ['items', 'items.product'],
        });
    }
    async findByUserId(userId) {
        const orders = await this.orderRepo.find({
            where: { user_id: userId },
            relations: ['items', 'items.product'],
        });
        if (!orders.length) {
            throw new common_1.NotFoundException(`No orders found for user ID ${userId}`);
        }
        return orders;
    }
    async createOrder(userId) {
        const cart = await this.cartRepo.findOne({
            where: { user_id: userId, status: 'active' },
        });
        if (!cart) {
            throw new common_1.NotFoundException('No active cart found');
        }
        const cartItems = await this.cartItemRepo.find({
            where: { cart_id: cart.id },
            relations: ['product'],
        });
        if (!cartItems.length) {
            throw new common_1.NotFoundException('Cart is empty');
        }
        let total = 0;
        for (const item of cartItems) {
            const product = item.product;
            if (!product) {
                throw new common_1.NotFoundException(`Product not found (ID: ${item.product_id})`);
            }
            if (product.stock < item.quantity) {
                throw new common_1.NotFoundException(`Not enough stock for ${product.name}`);
            }
            total += product.price * item.quantity;
            product.stock -= item.quantity;
            await this.productRepo.save(product);
        }
        const order = this.orderRepo.create({
            user_id: userId,
            total,
        });
        const savedOrder = await this.orderRepo.save(order);
        for (const item of cartItems) {
            item.order = savedOrder;
            await this.cartItemRepo.save(item);
        }
        cart.status = 'checked_out';
        await this.cartRepo.save(cart);
        return savedOrder;
    }
};
exports.OrderService = OrderService;
exports.OrderService = OrderService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(order_entity_1.Order)),
    __param(1, (0, typeorm_1.InjectRepository)(cart_entity_1.Cart)),
    __param(2, (0, typeorm_1.InjectRepository)(cart_items_entity_1.CartItem)),
    __param(3, (0, typeorm_1.InjectRepository)(product_entity_1.Product)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], OrderService);
//# sourceMappingURL=order.service.js.map