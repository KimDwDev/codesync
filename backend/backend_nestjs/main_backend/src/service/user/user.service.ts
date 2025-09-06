import { Injectable, Logger } from '@nestjs/common';
import { AuthUserService } from 'src/auth/auth.service.user';
import { ContractDto, JwtSendTokenDto, PayloadDto, SignUpDto } from 'src/dto';

@Injectable()
export class UserService {
  private logger = new Logger(UserService.name)
  constructor(private auth:AuthUserService){}

  async send_contract(dto:ContractDto) :Promise<object> {
    try {
      const contract_name = await this.auth.make_contract(dto)
      return {message : contract_name}
    }
    catch(err) {
      this.logger.log(err.cause)
      throw err
    }
  }

  async signup(dto:SignUpDto) :Promise<object> {
    try {
      const message = await this.auth.add_user(dto)
      return {message}
    }
    catch(err) {
      this.logger.log(err.cause)
      throw err
    }
  }

  make_dto( datas:any,names:any[],dto:any ) : any {
    const newDto = new dto
    names.forEach(name => {
      newDto[name] = datas[name]
    })
    return newDto
  }

  async login(dto:PayloadDto) : Promise<JwtSendTokenDto> {
    try {
      const Jwtdtos = await this.auth.make_jwt(dto)
      const jwt_tokens = await this.auth.save_jwt(Jwtdtos)
      return jwt_tokens
    }
    catch(err){
      this.logger.log(err.cause)
      throw err
    }
  }

}