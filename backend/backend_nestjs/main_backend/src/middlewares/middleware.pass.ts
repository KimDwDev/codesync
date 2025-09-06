import { HttpException, HttpStatus, Injectable, Logger, NestMiddleware, Scope } from "@nestjs/common";
import { NextFunction, Request, Response } from "express";

@Injectable({scope:Scope.REQUEST})
export class MiddlewarePass implements NestMiddleware {
  private logger = new Logger(MiddlewarePass.name)


  use(req: Request, res: Response, next: NextFunction) : void {
    const cookies = req.cookies
    const computer_number = cookies["computer_number"]
    const access_token = cookies["access_token"]
    try {
      if (computer_number && access_token) {
        req.headers["computer_number"] = computer_number
        req.headers["Authorization"] = `Bearer ${access_token}`
        next()
      }
      else {
        throw new HttpException({
          message : "서버에 오류 발생 다시 로그인 해주세요.",
          status : HttpStatus.BAD_GATEWAY
        },HttpStatus.BAD_GATEWAY,{
          cause : "시스템 오류: 쿠키에 컴퓨터와 access_token이 존재하지 않음"
        })
      }
    }
    catch(err) {
      this.logger.log(err.cause)
      throw next(err)
    }

  }
}