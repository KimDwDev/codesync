import { Module } from '@nestjs/common';
import { UserController } from './user.controller';
import { UserService } from './user.service';
import { AuthUserService } from 'src/auth/auth.service.user';
import { PrismaService } from 'src/auth/prisma';
import { RedisService } from 'src/auth/redis';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';

@Module({
  controllers: [UserController],
  providers: [
    UserService,
    AuthUserService,

    PrismaService,
    RedisService,
    ConfigService,
    JwtService,
    
  ]
})
export class UserModule {}
