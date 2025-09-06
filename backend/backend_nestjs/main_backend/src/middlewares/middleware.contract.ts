import { HttpException, HttpStatus, Injectable, NestMiddleware, Scope } from "@nestjs/common";
import { NextFunction, Request, Response } from "express";

@Injectable({scope:Scope.REQUEST})
export class MiddlewareContract implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) : void {
    
    try {
      if (req.body["check1"] === "false" || req.body["check2"] === "false" || !req.body["check1"] ||  !req.body["check2"]) {
        throw new  HttpException({
          message : "인증서에 오류가 있습니다. 다시 약간을 동의 후 이용해 주시길 바랍니다." ,
          status : HttpStatus.BAD_GATEWAY
        },HttpStatus.BAD_GATEWAY, {
          cause : "시스템 오류: 인증서 오류"
        })
      }
      else {
        Array.from(["check1","check2","choice"]).forEach(name => {
          req.body[name] === true ? req.body[name] = true : req.body[name] = false
        })
        next()
      }
    }
    catch(err) {
      throw next(err)
    }

  }
}