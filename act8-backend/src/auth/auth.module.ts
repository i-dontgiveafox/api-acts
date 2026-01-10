import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { UsersModule } from '../users/users.module';
import { JwtModule } from '@nestjs/jwt';
import { jwtConstants } from './constants';
import { JwtStrategy } from './jwt.strategy'; // <-- import it
import { PassportModule } from '@nestjs/passport';

@Module({
  imports: [
    UsersModule,
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.register({
      secret: jwtConstants.secret,
      signOptions: { expiresIn: 3600 }, // 1 hour in seconds
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, JwtStrategy], // <-- add JwtStrategy here
  exports: [AuthService, PassportModule, JwtModule],
})
export class AuthModule {}
