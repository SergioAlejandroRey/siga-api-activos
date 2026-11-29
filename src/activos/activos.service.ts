import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Activo } from './activo.entity.js';
import { CreateActivoDto } from './dto/create-activo.dto.js';
import { UpdateActivoDto } from './dto/update-activo.dto.js';

export interface FiltrosActivo {
  search?: string;
  categoria?: string;
  estado?: string;
}

@Injectable()
export class ActivosService {
  constructor(
    @InjectRepository(Activo)
    private readonly activosRepository: Repository<Activo>,
  ) {}

  findAll(filtros: FiltrosActivo = {}) {
    const qb = this.activosRepository.createQueryBuilder('activo');
    const search = filtros.search?.trim();

    if (search) {
      qb.andWhere(
        '(activo.codigo ILIKE :search OR activo.nombre ILIKE :search OR activo.marca ILIKE :search OR activo.serie ILIKE :search)',
        { search: `%${search}%` },
      );
    }

    if (filtros.categoria?.trim()) {
      qb.andWhere('activo.categoria = :categoria', {
        categoria: filtros.categoria.trim(),
      });
    }

    if (filtros.estado?.trim()) {
      qb.andWhere('activo.estado = :estado', {
        estado: filtros.estado.trim(),
      });
    }

    return qb.orderBy('activo.id', 'ASC').getMany();
  }

  async findOne(id: number): Promise<Activo> {
    const activo = await this.activosRepository.findOne({ where: { id } });

    if (!activo) {
      throw new NotFoundException('Activo no encontrado');
    }

    return activo;
  }

  async resumen() {
    const [total, disponibles, prestados, mantenimiento, baja] =
      await Promise.all([
        this.activosRepository.count(),
        this.activosRepository.count({ where: { estado: 'Disponible' } }),
        this.activosRepository.count({ where: { estado: 'Prestado' } }),
        this.activosRepository.count({
          where: { estado: 'En mantenimiento' },
        }),
        this.activosRepository.count({ where: { estado: 'Dado de baja' } }),
      ]);

    return { total, disponibles, prestados, mantenimiento, baja };
  }

  async create(dto: CreateActivoDto): Promise<Activo> {
    const codigo = dto.codigo.trim().toUpperCase();
    const existente = await this.activosRepository.findOne({
      where: { codigo },
    });

    if (existente) {
      throw new ConflictException('Ya existe un activo con ese código');
    }

    const activo = this.activosRepository.create({
      codigo,
      nombre: dto.nombre.trim(),
      categoria: dto.categoria.trim(),
      marca: dto.marca?.trim() ?? '',
      modelo: dto.modelo?.trim() ?? '',
      serie: dto.serie?.trim() ?? '',
      estado: dto.estado ?? 'Disponible',
      responsable: dto.responsable?.trim() || null,
      ubicacion: dto.ubicacion.trim(),
      valor: dto.valor,
      vidaUtil: dto.vidaUtil,
      fechaCompra: dto.fechaCompra,
      descripcion: dto.descripcion?.trim() || null,
    });

    return this.activosRepository.save(activo);
  }

  async update(id: number, dto: UpdateActivoDto): Promise<Activo> {
    const activo = await this.findOne(id);

    if (dto.codigo !== undefined) {
      const codigo = dto.codigo.trim().toUpperCase();

      if (codigo !== activo.codigo) {
        const existente = await this.activosRepository.findOne({
          where: { codigo },
        });

        if (existente) {
          throw new ConflictException('Ya existe un activo con ese código');
        }
      }

      activo.codigo = codigo;
    }

    if (dto.nombre !== undefined) {
      activo.nombre = dto.nombre.trim();
    }

    if (dto.categoria !== undefined) {
      activo.categoria = dto.categoria.trim();
    }

    if (dto.marca !== undefined) {
      activo.marca = dto.marca.trim();
    }

    if (dto.modelo !== undefined) {
      activo.modelo = dto.modelo.trim();
    }

    if (dto.serie !== undefined) {
      activo.serie = dto.serie.trim();
    }

    if (dto.estado !== undefined) {
      activo.estado = dto.estado;
    }

    if (dto.responsable !== undefined) {
      activo.responsable = dto.responsable.trim() || null;
    }

    if (dto.ubicacion !== undefined) {
      activo.ubicacion = dto.ubicacion.trim();
    }

    if (dto.valor !== undefined) {
      activo.valor = dto.valor;
    }

    if (dto.vidaUtil !== undefined) {
      activo.vidaUtil = dto.vidaUtil;
    }

    if (dto.fechaCompra !== undefined) {
      activo.fechaCompra = dto.fechaCompra;
    }

    if (dto.descripcion !== undefined) {
      activo.descripcion = dto.descripcion.trim() || null;
    }

    return this.activosRepository.save(activo);
  }

  async remove(id: number) {
    const activo = await this.findOne(id);
    await this.activosRepository.remove(activo);

    return { mensaje: 'Activo eliminado correctamente' };
  }
}
