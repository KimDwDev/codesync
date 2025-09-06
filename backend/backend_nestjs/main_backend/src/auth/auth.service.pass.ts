import { HttpException, HttpStatus, Injectable, UnauthorizedException } from "@nestjs/common";
import { PrismaService } from "./prisma";
import { RedisService } from "./redis";
import { ConfigService } from "@nestjs/config";
import { JwtService } from "@nestjs/jwt";
import { JwtSendTokenDto, PayloadDto, UpdatePasswordDto, UpdateUserDto, jwtPayloadDto } from "src/dto";
import * as bcrypt from "bcrypt"
import * as argon from "argon2"

@Injectable()
export class AuthPassService {
  constructor(private prisma:PrismaService,private redis:RedisService,private config:ConfigService, private jwt:JwtService) {}


  async check_access_token(access_token:string) : Promise<PayloadDto> {
    try {
      const payload_check = await this.jwt.verifyAsync(access_token,{
        secret : this.config.get("JWT_ACCESS_SECRET")
      })
      const payload = new PayloadDto
      payload.userId = payload_check.userId
      payload.sub = payload_check.sub
      return payload
    }
    catch(err) {
      throw new UnauthorizedException(err)
    }
  }

  async check_refresh_token(computer_number:string) : Promise<jwtPayloadDto> {
    const refresh_token_hash = await this.prisma.authToken.findUnique({
      where : {
        computer_number
      },
      select : {
        refresh_token_hash :true
      }
    })
    const refresh_tokens = await this.redis.lrange(computer_number,0,1)
    if (refresh_tokens.length === 1) {
      const refresh_token = refresh_tokens[0]
      const check_refresh = await bcrypt.compare(refresh_token,refresh_token_hash.refresh_token_hash)
      if (!check_refresh) {
        throw new HttpException({
          message : "로그인에 실패했습니다. 다시 로그인 해주세요.",
          status : HttpStatus.INTERNAL_SERVER_ERROR
        },HttpStatus.INTERNAL_SERVER_ERROR,{
          cause : "시스템 오류: 리프레쉬 토큰 해쉬 인증에 실패함"
        })
      }
      else {
        try {
          const refresh_token_check = await this.jwt.verifyAsync(refresh_token,{
            secret : this.config.get("JWT_REFRESH_SECRET")
          })
          if  (refresh_token_check) {
            const payload = {
              userId : refresh_token_check.userId,
              sub : {
                email : refresh_token_check.sub.email,
                nickname : refresh_token_check.sub.nickname
              }
            }
            const new_access_token = await this.jwt.signAsync(payload,{
              secret : this.config.get("JWT_ACCESS_SECRET"),
              expiresIn : this.config.get("JWT_ACCESS_TIME")
            })
            await this.prisma.authToken.update({
              where : {
                computer_number 
              },
              data : {
                access_token : new_access_token
              }
            })
            if (new_access_token) {
              const new_jwt_tokens = new jwtPayloadDto
              new_jwt_tokens.new_access_token = new_access_token
              new_jwt_tokens.payload = payload
              return new_jwt_tokens
            }
          }
        }
        catch(err) {
          throw new HttpException({
            message : "로그인에 실패했습니다. 다시 로그인 해주세요.",
            status : HttpStatus.INTERNAL_SERVER_ERROR
          },HttpStatus.INTERNAL_SERVER_ERROR,{
            cause : "시스템 오류: 리프레쉬 토큰이 jwt인증에 실패함"
          })
        }
      }
    }
  }

  async delete_token(computer_number:string) :Promise<string> {
    try {
      await this.prisma.authToken.delete({
        where:{
          computer_number
        }
      })
      await this.redis.del(computer_number)
      return "인증 토큰이 삭제 되었습니다."
    }
    catch(err) {
      throw new HttpException({
        message : "서버에 오류가 발생했습니다. 다시 시도해주세요.",
        status : HttpStatus.INTERNAL_SERVER_ERROR
      },HttpStatus.INTERNAL_SERVER_ERROR,{
        cause :"시스템 오류: 인증 토큰 삭제중 오류 발생"
      })
    }
  }

  async add_blacklist(access_token:string) :Promise<string> {
    try {
      await this.redis.set(access_token,"true")
      await this.redis.expire(access_token,300,'XX')
      return "redis 블랙리스트에 추가했습니다."
    }
    catch(err) {
      throw new HttpException({
        message : "서버에 오류가 발생했습니다. 다시 시도해주세요.",
        status : HttpStatus.INTERNAL_SERVER_ERROR
      },HttpStatus.INTERNAL_SERVER_ERROR,{
        cause : "시스템 오류: redis에 블랙리스트로 지정될 access_token을 저장중 오류 발생"
      })
    }
  }

  async update_user(userId:string,dto:UpdateUserDto) : Promise<string> {
    try {
      await this.prisma.user.update({
        where : {
          id : userId
        },
        data : {
          first_name : dto.first_name,
          last_name : dto.last_name,
          gender : dto.gender,
          group : dto.group,
          phone_1 : dto.phone_1,
          phone_2 : dto.phone_2,
          phone_3 : dto.phone_3,
          introduce : dto.introduce
        }
      })
      return "저장 완료"
    }
    catch(err) {
      throw new HttpException({
        message : "데이터를 저장하는데 문제가 발생했습니다.",
        status : HttpStatus.BAD_REQUEST
      },HttpStatus.BAD_REQUEST,{
        cause : "시스템 오류: prisma에 저장하는데 오류가 발생함"
      })
    }
  }

  async update_password ( userId:string,dto:UpdatePasswordDto ) : Promise<string> {
    try {
      const new_hash = await argon.hash(dto.password)
      if (new_hash) {
        await this.prisma.user.update({
          where:{
            id : userId
          },data :{
            hash : new_hash
          }
        })
        return "비밀번호 변경이 완료되었습니다."
      }
    }
    catch(err) {
      throw new HttpException({
        message : "비밀번호를 변경하는데 문제가 발생했습니다."
      },HttpStatus.FORBIDDEN,{
        cause : "시스템 오류: 비밀번호 변경 오류"
      })
    }
  }

  async get_user(userId:string) : Promise<UpdateUserDto> {
    try {
      const user = await this.prisma.user.findUnique({
        where : {
          id : userId
        },select : {
          first_name : true,
          last_name : true ,
          gender : true,
          group : true,
          phone_1 : true,
          phone_2: true,
          phone_3 : true,
          introduce :  true
        }
      })
      const userdto = new UpdateUserDto
      userdto.first_name = user.first_name
      userdto.last_name = user.last_name
      userdto.gender = user.gender
      userdto.group = user.group
      userdto.introduce = user.introduce
      userdto.phone_1 = user.phone_1
      userdto.phone_2 = user.phone_2
      userdto.phone_3 = user.phone_3
      return userdto
    }
    catch(err) {
      throw new HttpException({
        message : "서버 오류 다시 로그인 해주시길 바랍니다.",
        status : HttpStatus.NOT_FOUND
      },HttpStatus.NOT_FOUND,{
        cause : "시스템 오류: 존재하지 않는 id"
      })
    }
  }

}