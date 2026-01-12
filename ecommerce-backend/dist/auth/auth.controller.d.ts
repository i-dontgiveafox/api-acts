import { AuthService } from './auth.service';
import { CreateUserDto } from '../user/dto/create-user.dto';
import { LoginUserDto } from '../user/dto/login-user.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    signup(dto: CreateUserDto): Promise<{
        message: string;
        userId: number;
    }>;
    login(dto: LoginUserDto): Promise<{
        message: string;
        user: {
            id: number;
            name: string;
            email: string;
            phone: string;
            address: string;
        };
    }>;
}
