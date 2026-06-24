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
    // Crear carrera
    const carrera = await this.prisma.carrera.create({
      data: { nombre: data.carrera },
    });

    // Crear materias
    const materias = await Promise.all(
      data.materias.map((nombre) =>
        this.prisma.materia.create({
          data: { nombre, carreraId: carrera.id },
        }),
      ),
    );

    // Consultar carrera con materias
    return this.prisma.carrera.findUnique({
      where: { id: carrera.id },
      include: { materias: true },
    });
  }

  async peticion2(data: Peticion2Dto) {
    // Crear ciclo
    const ciclo = await this.prisma.ciclo.create({
      data: { nombre: data.ciclo, activo: true },
    });

    // Crear estudiante
    const estudiante = await this.prisma.estudiante.create({
      data: {
        nombres: data.estudiante.nombres,
        apellidos: data.estudiante.apellidos,
        carreraId: data.carreraId,
      },
    });

    // Crear matrícula
    const matricula = await this.prisma.matricula.create({
      data: {
        estudianteId: estudiante.id,
        cicloId: ciclo.id,
        activa: true,
        paralelo: data.paralelo,
      },
    });

    // Consultar ciclo con matrículas activas y estudiantes
    return this.prisma.ciclo.findUnique({
      where: { id: ciclo.id },
      include: {
        matriculas: {
          where: { activa: true },
          include: { estudiante: true },
        },
      },
    });
  }

  async peticion3(data: Peticion3Dto) {
    // Verificar que ciclo existe y está activo
    const ciclo = await this.prisma.ciclo.findFirst({
      where: { id: data.cicloId, activo: true },
    });
    if (!ciclo) throw new Error('Ciclo no existe o no está activo');

    // Verificar que materia existe
    const materia = await this.prisma.materia.findUnique({
      where: { id: data.materiaId },
    });
    if (!materia) throw new Error('Materia no existe');

    // Crear laboratorio
    const laboratorio = await this.prisma.laboratorio.create({
      data: {
        nombre: data.nombre,
        cicloId: data.cicloId,
        materiaId: data.materiaId,
      },
    });

    // Consultar laboratorio con ciclo y materia
    return this.prisma.laboratorio.findUnique({
      where: { id: laboratorio.id },
      include: { ciclo: true, materia: true },
    });
  }
}