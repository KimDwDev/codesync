import { CanActivate, ExecutionContext, HttpException, HttpStatus, Injectable, Logger, UnauthorizedException } from "@nestjs/common";
import { AuthPassService } from "../auth.service.pass";

@Injectable()
export class GuardJwtPass implements CanActivate {
  private logger = new Logger(GuardJwtPass.name)
  constructor(private auth:AuthPassService) {}

  async canActivate(context: ExecutionContext):  Promise<boolean> {
    const request = context.switchToHttp().getRequest()
    try {
      const access_tokens = request.headers["Authorization"].split(" ")
      if (access_tokens.length < 2 ) {
        throw new HttpException({
          message : "서버에 오류가 발생했습니다 다시 로그인 해주세요.",
          status : HttpStatus.BAD_GATEWAY
        },HttpStatus.BAD_GATEWAY,{
          cause : "시스템 오류: access_token의 형식의 문제가 있음"
        })
      }
      else {
        const access_token = access_tokens[1]
        const payload = await this.auth.check_access_token(access_token)
        request.user = payload
        return true
      }
      
    }
    catch(err){
      if (err instanceof UnauthorizedException) {
        this.logger.log("리프레쉬 인증으로 들어갑니다.")
        const computer_number = request.headers["computer_number"]
        const jwtPayload = await this.auth.check_refresh_token(computer_number)
        context.switchToHttp().getResponse().cookie("access_token",jwtPayload.new_access_token,{
          httpOnly : true
        })
        request.user = jwtPayload.payload
        return true
      }
      else {
        this.logger.log(err.cause)
        throw err
      }
    }
  }

}