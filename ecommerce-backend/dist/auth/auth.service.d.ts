import { UserService } from '../user/user.service';
import { CreateUserDto } from '../user/dto/create-user.dto';
import { LoginUserDto } from '../user/dto/login-user.dto';
export declare class AuthService {
    private readonly userService;
    constructor(userService: UserService);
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
