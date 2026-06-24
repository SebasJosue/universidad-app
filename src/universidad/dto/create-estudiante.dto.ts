import {
  IsInt,
  IsString,
} from 'class-validator';

export class CreateEstudianteDto {
  @IsString()
  nombres!: string;

  @IsString()
  apellidos!: string;

  @IsInt()
  carreraId!: number;
}