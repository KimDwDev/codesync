import { MiddlewareConsumer, Module, NestModule, Req, RequestMethod } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { UserModule,PassModule } from './service';
import { AuthModule } from './auth/auth.module';
import * as CookieParser from "cookie-parser"
import { MiddlewareContract, MiddlewarePass } from './middlewares';
import { JwtModule } from '@nestjs/jwt';
import { MiddlewareLogin } from './middlewares/middleware.login';
import { RedisService } from './auth/redis';
import { PrismaService } from './auth/prisma';

@Module({
  imports: [
    ConfigModule.forRoot({}),
    JwtModule.registerAsync({
      imports : [ConfigModule],
      useFactory : async(config:ConfigService) => ({
        secret : config.get("JWT_ACCESS_SECRET"),
        signOptions : {
          expiresIn : config.get("JWT_ACCESS_TIME")
        }
      }),
      inject : [ConfigService]
    }),
    UserModule,
    AuthModule,
    PassModule
  ],
  controllers: [],
  providers: [
    RedisService,
    PrismaService,
    
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
    .apply(CookieParser())
    .forRoutes({ path:"*",method:RequestMethod.ALL })

    consumer
    .apply(MiddlewareContract)
    .forRoutes({ path:"/user/contract/",method:RequestMethod.POST })

    consumer
    .apply(MiddlewareLogin)
    .forRoutes({ path:"/user/login/",method:RequestMethod.POST })

    consumer
    .apply(MiddlewarePass)
    .forRoutes({ path:"/auth/*/",method:RequestMethod.ALL })

    
  }
  
}
