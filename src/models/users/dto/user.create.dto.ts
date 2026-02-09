import {
  IsNumber,
  IsString,
  MaxLength,
  MinLength,
  IsOptional,
} from 'class-validator';

export class CreateUserDto {
  @IsString()
  @MinLength(3)
  @MaxLength(8)
  name: string;

  @IsOptional()
  @IsNumber()
  age?: number;
}
