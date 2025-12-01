import {IsString, Matches, MinLength, MaxLength, IsNotEmpty} from 'class-validator';

export class LoginDto {
    @IsString()
    @IsNotEmpty()
    @MaxLength(50)
    firstName: string;

    @IsString()
    @IsNotEmpty()
    @MaxLength(50)
    lastName: string;

  @IsString()
  @MinLength(6)
  @MaxLength(100)
  password: string;
}
