import {
  IsBoolean,
  IsInt,
  IsString,
} from 'class-validator';

export class CreateMatriculaDto {
  @IsInt()
  estudianteId!: number;

  @IsInt()
  cicloId!: number;

  @IsBoolean()
  activa!: boolean;

  @IsString()
  paralelo!: string;
}