import {
  IsString,
} from 'class-validator';

export class Peticion3Dto {
  @IsString()
  nombre!: string;

  @IsString()
  ciclo!: string;

  @IsString()
  materia!: string;
}