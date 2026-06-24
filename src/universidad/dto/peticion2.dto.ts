import {
  IsInt,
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

  @IsInt()
  carreraId!: number;

  estudiante!: EstudianteDto;

  @IsString()
  paralelo!: string;
}