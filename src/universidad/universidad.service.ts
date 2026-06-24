import { Injectable } from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';

import { Peticion1Dto } from './dto/peticion1.dto.js';
import { Peticion2Dto } from './dto/peticion2.dto.js';
import { Peticion3Dto } from './dto/peticion3.dto.js';

@Injectable()
export class UniversidadService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  async peticion1(data: Peticion1Dto) {
    const { carrera, materias } = data;

    const nuevaCarrera = await this.prisma.carrera.create({
      data: { nombre: carrera },
    });

    const nuevasMaterias = await Promise.all(
      materias.map((nombre) =>
        this.prisma.materia.create({
          data: { nombre, carreraId: nuevaCarrera.id },
        }),
      ),
    );

    return this.prisma.carrera.findUnique({
      where: { id: nuevaCarrera.id },
      include: { materias: true },
    });
  }

  async peticion2(data: Peticion2Dto) {
    const { ciclo, carrera, estudiante, paralelo } = data;
    const { nombres, apellidos } = estudiante;

    const carreraExistente = await this.prisma.carrera.findFirst({
      where: { nombre: carrera },
    });
    if (!carreraExistente) {
      throw new Error(`Carrera "${carrera}" no existe`);
    }

    const nuevoCiclo = await this.prisma.ciclo.create({
      data: { nombre: ciclo, activo: true },
    });

    const nuevoEstudiante = await this.prisma.estudiante.create({
      data: {
        nombres,
        apellidos,
        carreraId: carreraExistente.id,
      },
    });

    await this.prisma.matricula.create({
      data: {
        estudianteId: nuevoEstudiante.id,
        cicloId: nuevoCiclo.id,
        activa: true,
        paralelo,
      },
    });

    return this.prisma.ciclo.findUnique({
      where: { id: nuevoCiclo.id },
      include: {
        matriculas: {
          where: { activa: true },
          include: { estudiante: true },
        },
      },
    });
  }

  async peticion3(data: Peticion3Dto) {
    const { nombre, ciclo, materia } = data;

    const cicloExistente = await this.prisma.ciclo.findFirst({
      where: { nombre: ciclo, activo: true },
    });
    if (!cicloExistente) {
      throw new Error(`Ciclo "${ciclo}" no existe o no está activo`);
    }

    const materiaExistente = await this.prisma.materia.findFirst({
      where: { nombre: materia },
    });
    if (!materiaExistente) {
      throw new Error(`Materia "${materia}" no existe`);
    }

    const laboratorio = await this.prisma.laboratorio.create({
      data: {
        nombre,
        cicloId: cicloExistente.id,
        materiaId: materiaExistente.id,
      },
    });

    return this.prisma.laboratorio.findUnique({
      where: { id: laboratorio.id },
      include: { ciclo: true, materia: true },
    });
  }
}