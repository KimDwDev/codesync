import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { PrismaService } from "./prisma";
import { RedisService } from "./redis";
import { ContractDto, JwtSendTokenDto, JwtTokenDto, LoginDto, PayloadDto, SignUpDto } from "src/dto";
import {v4 as uuid} from "uuid"
import * as argon from "argon2"
import * as bcrypt from "bcrypt"
import { JwtService } from "@nestjs/jwt";

@Injectable()
export class AuthUserService {
  constructor(private config:ConfigService, private prisma:PrismaService, private redis:RedisService,private jwt:JwtService) {}

  async make_contract(dto:ContractDto) : Promise<string> {
    try {
      const originName = await uuid()
      if (originName) {
        const contractName = `contract:${ originName.substring(0,25) }`
        const contractPromise = Array.from(["check1","check2","choice"]).map(async (name) => {
          await this.redis.rpush(contractName,dto[name])
        })
        await Promise.all(contractPromise)
        await this.redis.expire(contractName,3600,'XX')
        return contractName
      }
    }
    catch(err){
      throw new HttpException({
        message : "서버에 오류가 발생했습니다. 다시 시도해 주세요.",
        status : HttpStatus.INTERNAL_SERVER_ERROR
      },HttpStatus.INTERNAL_SERVER_ERROR,{
        cause : "시스템 오류 이용약간 저장중 오류 발생"
      })
    }
  }

  async add_user(dto:SignUpDto) : Promise<string> {
    const check_email = await this.prisma.user.findUnique({
      where : {
        email : dto.email
      }
    })
    if (check_email) {
      throw new HttpException({
        message : '이메일이 존재합니다.',
        status : HttpStatus.INTERNAL_SERVER_ERROR
      },HttpStatus.NOT_ACCEPTABLE,{
        cause : "시스템 오류: 이메일 중복"
      })
    }
    
    const check_nickname = await this.prisma.user.findUnique({
      where : {
        nickname : dto.nickname
      }
    })
    if (check_nickname) {
      throw new HttpException({
        message : "닉네임이 존재합니다.",
        status : HttpStatus.INTERNAL_SERVER_ERROR
      },HttpStatus.NOT_MODIFIED,{
        cause : "시스템 오류: 닉네임 중복"
      })
    }

    const contact_datas = await this.redis.lrange(dto.csm,0,3)
    if (contact_datas.length === 3){
      const parseDatas =contact_datas.map((data,idx) => {
        if (idx !==2 && data === "true") {
          return true
        }
        else if (idx ===2 ) {
          if (data === "true") {
            return true
          }
          else {
            return false
          }
        }
        else {
          throw new HttpException({
            message : "이용약간 부터 다시 체크해 주시길 바랍니다.",
            status : HttpStatus.BAD_REQUEST
          },HttpStatus.BAD_REQUEST, {
            cause : "시스템 오류: 인증서 오류"
          })
        }
      })
      const check_bnvs_token = await this.prisma.bnvsToken.findUnique({
        where : {
          token : dto.bnvs_token
        }
      })
      if (!check_bnvs_token) {
        throw new HttpException({
          message : "bnvs토큰을 다시 확인해주시길 바랍니다.",
          status : HttpStatus.INTERNAL_SERVER_ERROR
        },HttpStatus.NOT_FOUND,{
          cause : "시스템 오류: bnvs토큰이 존재하지 않음"
        })
      }
      try {
        const hash = await argon.hash(dto.password)
        await this.prisma.user.create({
          data : {
            email : dto.email,
            nickname : dto.nickname,
            hash,
            token : dto.bnvs_token,
            check1 : parseDatas[0],
            check2 : parseDatas[1],
            choice : parseDatas[2]
          }
        })
        return "회원가입이 완료했습니다."
      }
      catch(err) {
        throw new HttpException({
          message : "한개의 bnvs토큰은 한개의 계정만 이용가능합니다.",
          status : HttpStatus.INTERNAL_SERVER_ERROR
        },HttpStatus.FAILED_DEPENDENCY,{
          cause : "시스템 오류: bnvs 중복 사용"
        })
      }
      
    }
    else {
      throw new HttpException({
        message : "이용약간 부터 다시 체크해 주시길 바랍니다.",
        status : HttpStatus.BAD_REQUEST
      },HttpStatus.BAD_REQUEST, {
        cause : "시스템 오류: 인증서 오류"
      })
    }
  }
  
  async check_user(dto:LoginDto) :Promise<PayloadDto> {
    const check_email = await this.prisma.user.findUnique({
      where : {
        email : dto.email
      }
    })
    if (!check_email) {
      throw new HttpException({
        message : "이메일이 존재하지 않습니다.",
        status : HttpStatus.BAD_REQUEST
      },HttpStatus.NOT_FOUND,{
        cause : "시스템 오류: 존재하지 않는 이메일"
      })
    }

    const check_password = await argon.verify(check_email.hash,dto.password)
    if (!check_password) {
      throw new HttpException({
        message : "비밀번호가 존재하지 않습니다.",
        status : HttpStatus.BAD_REQUEST
      },HttpStatus.FORBIDDEN, {
        cause : "시스템 오류: 틀린 비밀번호"
      })
    }

    const payload = new PayloadDto
    payload.userId = check_email.id
    payload.sub = {
      email : check_email.email,
      nickname : check_email.nickname
    }
    return payload
  }

  async make_jwt(dto:PayloadDto) : Promise<JwtTokenDto> {
    const payload = {
      userId : dto.userId,
      sub : {
        email : dto.sub.email,
        nickname : dto.sub.nickname
      }
    }
    try {
      const originId = await uuid()
      const access_token = await this.jwt.signAsync(payload,{
        secret : this.config.get("JWT_ACCESS_SECRET"),
        expiresIn : this.config.get("JWT_ACCESS_TIME")
      })
      const refresh_token = await this.jwt.signAsync(payload,{
        secret : this.config.get("JWT_REFRESH_SECRET"),
        expiresIn : this.config.get("JWT_REFRESH_TIME")
      })
      const saltRounds = 10
      const refresh_token_hash = await bcrypt.hash(refresh_token,saltRounds)
      if (originId) {
        const computer_number = `computernumber:${originId}`
        const jwtTokens = new JwtTokenDto
        jwtTokens.computer_number = computer_number
        jwtTokens.refresh_token = refresh_token 
        jwtTokens.refresh_token_hash = refresh_token_hash
        jwtTokens.access_token = access_token
        jwtTokens.userId = payload.userId
        return jwtTokens
      }
    }
    catch (err) {
      throw new HttpException({
        message : "서버에서 요청을 처리하면서 문제가 발생했습니다.",
        status : HttpStatus.INTERNAL_SERVER_ERROR
      },HttpStatus.INTERNAL_SERVER_ERROR,{
        cause : "시스템 오류: jwt의 토큰 생성중 오류가 발생함"
      })
    }
  }

  async save_jwt(dto:JwtTokenDto) :Promise<JwtSendTokenDto> {
    try {
      await this.redis.rpush(dto.computer_number,dto.refresh_token)
      await this.redis.expire(dto.computer_number,604800,'XX')
      await this.prisma.authToken.create({
        data : {
          computer_number : dto.computer_number,
          refresh_token_hash : dto.refresh_token_hash,
          access_token : dto.access_token,
          userId : dto.userId
        }
      })
      const jwt_token = new JwtSendTokenDto
      jwt_token.computer_number = dto.computer_number
      jwt_token.access_token = dto.access_token
      return jwt_token
    }
    catch(err) {
      throw new HttpException({
        message : "서버에서 요청을 처리하면서 문제가 발생했습니다.",
        status : HttpStatus.INTERNAL_SERVER_ERROR
      },HttpStatus.INTERNAL_SERVER_ERROR,{
        cause : "시스템 오류: jwt의 토큰을 저장하면서 문제가 발생함"
      })
    }
  }



}