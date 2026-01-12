import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UserModule } from '../user/user.module';

@Module({
  imports: [UserModule], // AuthService uses UserService
  controllers: [AuthController],
  providers: [AuthService], // <-- must include AuthService here
  exports: [AuthService],   // optional, if other modules need it
})
export class AuthModule {}
