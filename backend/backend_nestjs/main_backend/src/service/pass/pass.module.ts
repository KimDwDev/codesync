import { Module } from '@nestjs/common';
import { PassService } from './pass.service';
import { PassController } from './pass.controller';
import { AuthPassService } from 'src/auth/auth.service.pass';
import { PrismaService } from 'src/auth/prisma';
import { RedisService } from 'src/auth/redis';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { GuardJwtPass } from 'src/auth/guards/guard.jwt.pass';

@Module({
  providers: [
    PassService,
    AuthPassService,
    GuardJwtPass,
    
    PrismaService,
    RedisService,
    ConfigService,
    JwtService,
  
  
  ],
  controllers: [PassController]
})
export class PassModule {}
