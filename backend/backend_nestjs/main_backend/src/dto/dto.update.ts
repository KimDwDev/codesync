import { IsIn, IsNotEmpty, IsOptional, IsString, MaxLength, Min, MinLength } from "class-validator";

export class UpdateUserDto {

  @IsOptional()
  @IsString()
  @MinLength(1)
  @MaxLength(10)
  first_name : string
  
  @IsOptional()
  @IsString()
  @MinLength(1)
  @MaxLength(30)
  last_name : string

  @IsOptional()
  @IsString()
  @IsIn(["man","woman"])
  gender : string

  @IsOptional()
  @IsString()
  @IsIn(["student","employee","developer","free"])
  group : string

  @IsOptional()
  @IsString()
  @MinLength(1)
  @MaxLength(10)
  phone_1 : string
  
  @IsOptional()
  @IsString()
  @MinLength(1)
  @MaxLength(10)
  phone_2 : string

  @IsOptional()
  @IsString()
  @MinLength(1)
  @MaxLength(10)
  phone_3 : string

  @IsOptional()
  @IsString()
  @MinLength(1)
  @MaxLength(300)
  introduce : string
}