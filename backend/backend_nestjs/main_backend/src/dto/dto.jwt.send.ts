import { IsNotEmpty, IsString } from "class-validator"

export class JwtSendTokenDto {

  @IsNotEmpty()
  @IsString()
  computer_number : string

  @IsNotEmpty()
  @IsString()
  access_token : string
}