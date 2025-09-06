import { IsNotEmpty, IsString } from "class-validator"

export class JwtTokenDto {

  @IsNotEmpty()
  @IsString()
  computer_number : string

  @IsNotEmpty()
  @IsString()
  refresh_token : string

  @IsNotEmpty()
  @IsString()
  refresh_token_hash : string

  @IsNotEmpty()
  @IsString()
  access_token : string

  @IsNotEmpty()
  @IsString()
  userId : string
}