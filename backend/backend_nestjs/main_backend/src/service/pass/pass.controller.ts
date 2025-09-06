import { Body, Controller, Get, Post, Req, Res, UseGuards, UsePipes, ValidationPipe } from '@nestjs/common';
import { PassService } from './pass.service';
import { GuardJwtPass } from 'src/auth/guards/guard.jwt.pass';
import { Request, Response } from 'express';
import { JwtSendTokenDto, UpdatePasswordDto, UpdateUserDto } from 'src/dto';

@UseGuards(GuardJwtPass)
@Controller('auth')
export class PassController {
  constructor(private readonly main:PassService){}

  @Get('logout')
  logout(@Req() req:Request , @Res({ passthrough:true }) res:Response) :object {
    const cookies = req.cookies
    const cookieData = {}
    const cookieList = ["computer_number","access_token"]
    cookieList.forEach(cookie => {
      cookieData[cookie] = cookies[cookie]
      res.cookie(cookie,"",{
        httpOnly : true
      })
    })
    const jwtdto = this.main.makeDto(cookieData,cookieList,JwtSendTokenDto)
    return this.main.logout(jwtdto)
  }

  @UsePipes(new ValidationPipe({
    whitelist : true
  }))
  @Post("update")
  update(@Req() req: Request ,@Body() dto:UpdateUserDto) : object {
    const request = req.user
    return this.main.update(request["userId"],dto)
  }

  @UsePipes(new ValidationPipe({
    whitelist : true
  }))
  @Post("update/password")
  update_password(@Req() req:Request, @Body() dto:UpdatePasswordDto) {
    const request = req.user
    return this.main.update_password(request["userId"],dto)
  }

  @Get("user/get")
  async get_user(@Req() req:Request) : Promise<UpdateUserDto> {
    const userId = req.user["userId"]
    return this.main.get_user(userId)
  }

}
