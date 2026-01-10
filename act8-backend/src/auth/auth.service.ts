import { Injectable, UnauthorizedException, InternalServerErrorException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { LoginDto } from './dto/login.dto';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { jwtConstants } from './constants'; // make sure you import this

@Injectable()
export class AuthService {
  constructor(private usersService: UsersService, private jwtService: JwtService) {}

  async register(username: string, password: string) {
    const existing = await this.usersService.findByUsername(username);
    if (existing) {
      throw new Error('Username already exists');
    }

    const hashed = await bcrypt.hash(password, 10);
    return this.usersService.createUser(username, hashed);
  }

  // <-- Replace your old login method with this
    async login(loginDto: LoginDto) {
    console.log('Login attempt:', loginDto);

    const user = await this.usersService.findByUsername(loginDto.username);
    console.log('User from DB:', user);

    if (!user) throw new UnauthorizedException('Invalid credentials');

    const isPasswordValid = await bcrypt.compare(loginDto.password, user.password);
    console.log('Password valid:', isPasswordValid);

    if (!isPasswordValid) throw new UnauthorizedException('Invalid credentials');

    const payload = { username: user.username, sub: user.id };

    // <-- check JWT secret
    console.log('JWT secret before sign:', jwtConstants.secret);

    const access_token = this.jwtService.sign(payload);
    console.log('Generated JWT:', access_token);

    return { access_token, user: { id: user.id, username: user.username } };
    }

}
