"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const product_module_1 = require("./product/product.module");
const cart_module_1 = require("./cart/cart.module");
const order_module_1 = require("./order/order.module");
const product_entity_1 = require("./product/product.entity");
const cart_entity_1 = require("./cart/entities/cart.entity");
const order_entity_1 = require("./order/order.entity");
const user_module_1 = require("./user/user.module");
const auth_module_1 = require("./auth/auth.module");
const user_entity_1 = require("./user/entities/user.entity");
const cart_items_entity_1 = require("./cart/entities/cart_items.entity");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forRoot({
                type: 'mysql',
                host: '127.0.0.1',
                port: 3306,
                username: 'root',
                password: 'password',
                database: 'ecommerce',
                entities: [user_entity_1.User, product_entity_1.Product, cart_entity_1.Cart, cart_items_entity_1.CartItem, order_entity_1.Order],
                synchronize: true,
            }),
            product_module_1.ProductModule,
            cart_module_1.CartModule,
            order_module_1.OrderModule,
            user_module_1.UserModule,
            auth_module_1.AuthModule,
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map