import { Type } from "class-transformer"
import { IsEmail, IsNotEmpty, IsString, MaxLength, MinLength } from "class-validator"

class Sub {

  @IsNotEmpty()
  @IsEmail()
  email : string

  @IsNotEmpty()
  @IsString()
  @MinLength(3)
  @MaxLength(16)
  nickname : string
}

class Payload {

  @IsNotEmpty()
  @IsString()
  userId : string

  @IsNotEmpty()
  @Type(() => Sub)
  sub : Sub

}

export class jwtPayloadDto {

  @IsNotEmpty()
  @IsString()
  new_access_token : string

  @IsNotEmpty()
  @Type(() => Payload) 
  payload : Payload
}