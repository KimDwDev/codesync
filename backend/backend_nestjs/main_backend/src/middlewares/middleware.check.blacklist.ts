import { HttpException, HttpStatus, Injectable, Logger, NestMiddleware, Scope } from "@nestjs/common";
import { NextFunction, Request, Response } from "express";
import { RedisService } from "src/auth/redis";

@Injectable({scope:Scope.REQUEST})
export class MiddlewareCheckBlackList implements NestMiddleware {
  private logger = new Logger(MiddlewareCheckBlackList.name)
  constructor(private redis:RedisService) {}
  async use(req: Request, res: Response, next: NextFunction) :Promise<void> {
    const cookies = req.cookies
    try {
      const check_blacklist = await this.redis.get(cookies["access_token"])
      if (check_blacklist) {
        throw new HttpException({
          message : "서버에 오류가 발생했습니다. 다시 로그인 해주세요.",
          status : HttpStatus.BAD_GATEWAY
        },HttpStatus.BAD_GATEWAY,{
          cause : "시스템 오류: 블랙리스트에 존재하는 access_token"
        })
      }
      else {
        next()
      }
    }
    catch(err) {
      this.logger.log(err.cause)
      throw next(err)
    } 
  }
}