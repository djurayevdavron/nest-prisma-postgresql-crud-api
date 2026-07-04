import {
  IsEmail,
  IsOptional,
  IsString,
  Length,
  Matches,
  MaxLength,
} from 'class-validator';

export class UpdateUserDto {
  @IsOptional()
  @IsString()
  @Length(3, 30)
  @Matches(/^[A-Za-zʻʼ' ]+$/, {
    message: "name faqat harflardan iborat bo'lishi kerak",
  })
  name?: string;

  @IsOptional()
  @IsEmail()
  @MaxLength(100)
  email?: string;
}