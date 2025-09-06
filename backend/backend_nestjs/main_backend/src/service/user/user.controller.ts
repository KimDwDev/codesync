import { Body, Controller, Post, Req, Res, UseGuards, UsePipes, ValidationPipe } from '@nestjs/common';
import { ContractDto, PayloadDto, SignUpDto } from 'src/dto';
import { UserService } from './user.service';
import { AuthGuard } from '@nestjs/passport';
import { Request, Response } from 'express';

@Controller('user')
export class UserController {
  constructor(private readonly main:UserService) {}

  @UsePipes(new ValidationPipe({
    whitelist : true
  }))
  @Post("contract")
  contract(@Body() dto:ContractDto) :object {
    return this.main.send_contract(dto)
  }
  
  @UsePipes(new ValidationPipe({
    whitelist : true
  }))
  @Post("signup")
  signup(@Body() dto:SignUpDto) :object {
    return this.main.signup(dto)
  }

  @UseGuards(AuthGuard("local_user")) 
  @Post("login")
  async login(@Req() req:Request, @Res({passthrough:true}) res:Response) : Promise<object> {
    const request = req.user
    const payload = this.main.make_dto(request,["userId","sub"],PayloadDto)
    const jwt_tokens = await this.main.login(payload)
    Array.from(["computer_number","access_token"]).forEach(name => {
      res.cookie(name,jwt_tokens[name],{
        httpOnly : true
      })
    })
    return {message:request["sub"]["nickname"]}
  }
 
}
