import { IsBoolean, IsNotEmpty } from "class-validator"

export class ContractDto {

  @IsNotEmpty()
  @IsBoolean()
  check1 : boolean

  @IsNotEmpty()
  @IsBoolean()
  check2 : boolean

  @IsNotEmpty()
  @IsBoolean()
  choice : boolean

}