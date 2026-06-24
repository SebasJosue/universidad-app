import {
  IsInt,
  IsString,
} from 'class-validator';

export class CreateMateriaDto {
  @IsString()
  nombre!: string;

  @IsInt()
  carreraId!: number;
}