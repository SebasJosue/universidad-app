import {
  IsArray,
  IsString,
} from 'class-validator';

export class Peticion1Dto {
  @IsString()
  carrera!: string;

  @IsArray()
  @IsString({ each: true })
  materias!: string[];
}