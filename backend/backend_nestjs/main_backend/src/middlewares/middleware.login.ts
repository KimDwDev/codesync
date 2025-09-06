import { HttpException, HttpStatus, Injectable, Logger, NestMiddleware, Scope } from "@nestjs/common";
import { NextFunction, Request, Response } from "express";
import { PrismaService } from "src/auth/prisma";
import { RedisService } from "src/auth/redis";

@Injectable({scope:Scope.REQUEST})
export class MiddlewareLogin implements NestMiddleware {
  private logger = new Logger(MiddlewareLogin.name)
  constructor(private redis:RedisService,private prisma:PrismaService) {}

  async use(req: Request, res: Response, next: NextFunction) :Promise<void> {
    const cookies = req.cookies
    const computer_number = cookies["computer_number"] 
    const access_token = cookies["access_token"]
    try {
        if (computer_number || access_token) {
          Array.from(["computer_number","access_token"]).forEach(cookie => {
            res.cookie(cookie,"",{
              httpOnly : true
            })
          })
          await this.redis.del(computer_number)
          await this.prisma.authToken.delete({
            where : {
              computer_number 
            }
          })
          throw new HttpException({
            message : "이미 한번 로그인 했습니다. 다시 로그인 해주세요.",
            status : HttpStatus.BAD_GATEWAY
          },HttpStatus.BAD_GATEWAY, {
            cause : "시스템 오류: 두번의 로그인 시도"
          })
        }
        else {
          next()
        }
      }
    catch(err) {
      throw next(err)
    }

  }
}