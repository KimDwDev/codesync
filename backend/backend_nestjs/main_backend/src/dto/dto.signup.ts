import { IsEmail, IsNotEmpty, IsString, MaxLength, MinLength } from "class-validator";

export class SignUpDto {

  @IsNotEmpty()
  @IsEmail()
  email : string

  @IsNotEmpty()
  @IsString()
  @MinLength(4)
  @MaxLength(16)
  password : string 

  @IsNotEmpty()
  @IsString()
  @MinLength(3)
  @MaxLength(16)
  nickname : string

  @IsNotEmpty()
  @IsString()
  bnvs_token : string

  @IsNotEmpty()
  @IsString()
  csm : string

}