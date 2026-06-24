import {
  IsInt,
  IsString,
} from 'class-validator';

export class CreateLaboratorioDto {
  @IsString()
  nombre!: string;

  @IsInt()
  cicloId!: number;

  @IsInt()
  materiaId!: number;
}