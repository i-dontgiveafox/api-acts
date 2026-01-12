import { Injectable, BadRequestException } from '@nestjs/common';
import { UserService } from '../user/user.service';
import { CreateUserDto  } from '../user/dto/create-user.dto';
import { LoginUserDto  } from '../user/dto/login-user.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(private readonly userService: UserService) {}

  async signup(dto: CreateUserDto ) {
    const existingUser = await this.userService.findByEmail(dto.email);

    if (existingUser) {
      throw new BadRequestException('Email already registered');
    }

    const hashedPassword = await bcrypt.hash(dto.password, 10);

    const user = await this.userService.create({
      name: dto.name,
      email: dto.email,
      password: hashedPassword,
      phone: dto.phone,     
      address: dto.address,   
    });

    return {
      message: 'Signup successful',
      userId: user.id,
    };
  }

  async login(dto: LoginUserDto) {
  const user = await this.userService.findByEmail(dto.email);

  if (!user) {
    throw new BadRequestException('Invalid email or password');
  }

  const isPasswordValid = await bcrypt.compare(dto.password, user.password);
  if (!isPasswordValid) {
    throw new BadRequestException('Invalid email or password');
  }

  // Include phone and address
  return {
    message: 'Login successful',
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      address: user.address,
    },
  };
}

}
