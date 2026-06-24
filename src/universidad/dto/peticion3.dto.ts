import {
  IsInt,
  IsString,
} from 'class-validator';

export class Peticion3Dto {
  @IsString()
  nombre!: string;

  @IsInt()
  cicloId!: number;

  @IsInt()
  materiaId!: number;
}