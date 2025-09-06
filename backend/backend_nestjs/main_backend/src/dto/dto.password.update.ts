import { IsNotEmpty, IsString, MaxLength, MinLength } from "class-validator";

export class UpdatePasswordDto {

  @IsNotEmpty()
  @IsString()
  @MinLength(4)
  @MaxLength(16)
  password : string


}