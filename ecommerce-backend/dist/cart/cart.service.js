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
exports.CartService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const cart_entity_1 = require("./entities/cart.entity");
const cart_items_entity_1 = require("./entities/cart_items.entity");
let CartService = class CartService {
    cartRepo;
    cartItemRepo;
    constructor(cartRepo, cartItemRepo) {
        this.cartRepo = cartRepo;
        this.cartItemRepo = cartItemRepo;
    }
    async getOrCreateCart(userId) {
        let cart = await this.cartRepo.findOne({
            where: { user_id: userId, status: 'active' },
        });
        if (!cart) {
            cart = this.cartRepo.create({ user_id: userId });
            cart = await this.cartRepo.save(cart);
        }
        return cart;
    }
    async getCart(userId) {
        const cart = await this.getOrCreateCart(userId);
        return this.cartItemRepo.find({
            where: { cart_id: cart.id },
            relations: ['product'],
        });
    }
    async addToCart(userId, productId, quantity) {
        const cart = await this.getOrCreateCart(userId);
        const existingItem = await this.cartItemRepo.findOne({
            where: { cart_id: cart.id, product_id: productId },
        });
        if (existingItem) {
            existingItem.quantity += quantity;
            await this.cartItemRepo.save(existingItem);
        }
        else {
            const newItem = this.cartItemRepo.create({
                cart_id: cart.id,
                product_id: productId,
                quantity,
            });
            await this.cartItemRepo.save(newItem);
        }
        return this.getCart(userId);
    }
    async updateItem(itemId, quantity) {
        const item = await this.cartItemRepo.findOne({ where: { id: itemId } });
        if (!item)
            throw new common_1.NotFoundException('Cart item not found');
        item.quantity = quantity;
        await this.cartItemRepo.save(item);
        const cart = await this.cartRepo.findOne({ where: { id: item.cart_id } });
        if (!cart)
            throw new common_1.NotFoundException('Cart not found');
        return this.getCart(cart.user_id);
    }
    async removeItem(itemId) {
        const item = await this.cartItemRepo.findOne({ where: { id: itemId } });
        if (!item)
            throw new common_1.NotFoundException('Cart item not found');
        await this.cartItemRepo.delete(itemId);
        const cart = await this.cartRepo.findOne({ where: { id: item.cart_id } });
        if (!cart)
            throw new common_1.NotFoundException('Cart not found');
        return this.getCart(cart.user_id);
    }
    async clearCart(userId) {
        const cart = await this.getOrCreateCart(userId);
        await this.cartItemRepo.delete({ cart_id: cart.id });
    }
};
exports.CartService = CartService;
exports.CartService = CartService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(cart_entity_1.Cart)),
    __param(1, (0, typeorm_1.InjectRepository)(cart_items_entity_1.CartItem)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], CartService);
//# sourceMappingURL=cart.service.js.map