import { Global, Module } from '@nestjs/common';
import { AuthUserService } from './auth.service.user';
import { ConfigService } from '@nestjs/config';
import { RedisService } from './redis';
import { PrismaService } from './prisma';
import { GuardLocalLogin } from './guards';
import { StrategyLocalLogin } from './strategys';
import { JwtService } from '@nestjs/jwt';
import { AuthPassService } from './auth.service.pass';
import { GuardJwtPass } from './guards/guard.jwt.pass';

@Global()
@Module({
  providers : [
    AuthUserService,
    AuthPassService,

    ConfigService,
    RedisService,
    PrismaService,
    JwtService,

    GuardLocalLogin,
    StrategyLocalLogin,
    GuardJwtPass,
    
    
  ],
  exports : [
    AuthUserService,
    AuthPassService,
    
  ]
})
export class AuthModule {}
