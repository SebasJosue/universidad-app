import {
  IsString,
} from 'class-validator';

class EstudianteDto {
  @IsString()
  nombres!: string;

  @IsString()
  apellidos!: string;
}

export class Peticion2Dto {
  @IsString()
  ciclo!: string;

  @IsString()
  carrera!: string;

  estudiante!: EstudianteDto;

  @IsString()
  paralelo!: string;
}