import { Type } from 'class-transformer';
import {
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsPositive,
  IsString,
  Length,
  Max,
  Min,
} from 'class-validator';

export class CreateProductDto {
  @IsString()
  @IsNotEmpty()
  @Length(2, 50)
  name: string;

  @Type(() => Number)
  @IsNumber()
  @IsPositive()
  @Min(1)
  @Max(1000000)
  price: number;

  @Type(() => Number)
  @IsInt()
  @IsPositive()
  @Min(1)
  userId: number;
}