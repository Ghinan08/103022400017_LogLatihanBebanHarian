import { Transform } from 'class-transformer';
import { IsString, MaxLength, MinLength } from 'class-validator';

export class ParseLatihanDto {
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString({ message: 'Teks harus berupa string' })
  @MinLength(3, { message: 'Teks minimal 3 karakter' })
  @MaxLength(300, { message: 'Teks maksimal 300 karakter' })
  teks: string;
}
