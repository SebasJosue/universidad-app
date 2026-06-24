import {
  IsBoolean,
  IsString,
} from 'class-validator';

export class CreateCicloDto {
  @IsString()
  nombre!: string;

  @IsBoolean()
  activo!: boolean;
}