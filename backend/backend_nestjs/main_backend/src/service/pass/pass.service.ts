import { Injectable, Logger } from '@nestjs/common';
import { AuthPassService } from 'src/auth/auth.service.pass';
import { JwtSendTokenDto, UpdatePasswordDto, UpdateUserDto } from 'src/dto';

@Injectable()
export class PassService {
  private logger = new Logger(PassService.name)
  constructor(private auth:AuthPassService){}

  async logout(dto:JwtSendTokenDto) :Promise<object> {
    try {
      const message1 = await this.auth.delete_token(dto.computer_number)
      this.logger.log(message1)
      const message2 = await this.auth.add_blacklist(dto.access_token)
      this.logger.log(message2)
      return {message:"로그아웃 되었습니다."}
    } 
    catch (err) {
      this.logger.log(err.cause)
      throw err
    }
  }

  makeDto(datas:any,names:any[],dto:any) : any {
    const newDto = new dto
    names.forEach(name => {
      newDto[name] = datas[name]
    })
    return newDto
  }

  async update(userId:string,dto:UpdateUserDto) : Promise<object> {
    try {
      const message = await this.auth.update_user(userId,dto)
      return {message}

    }
    catch (err) {
      this.logger.log(err.cause)
      throw err
    }
  }

  async update_password( userId:string,dto:UpdatePasswordDto ) : Promise<object> {
    try {
      const message = await this.auth.update_password(userId,dto)
      return { message }
    }
    catch (err) {
      this.logger.log(err.cause)
      throw err
    }
  }

  async get_user(userId:string) : Promise<UpdateUserDto> {
    try {
      const userdto = await this.auth.get_user(userId)
      return userdto
    }
    catch(err) {
      this.logger.log(err.cause)
      throw err
    }

  }

}
