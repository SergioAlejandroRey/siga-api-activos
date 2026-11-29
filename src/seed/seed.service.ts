import { Injectable, Logger, OnApplicationBootstrap } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import { Repository } from 'typeorm';
import { Activo } from '../activos/activo.entity.js';
import { Usuario } from '../usuarios/usuario.entity.js';

const ACTIVOS_DEMO = [
  {
    codigo: 'ACT-001',
    nombre: 'Computador de escritorio',
    categoria: 'Computador',
    marca: 'Lenovo',
    modelo: 'ThinkCentre M70q',
    serie: 'SN-LNV-2024-001',
    estado: 'Disponible',
    responsable: null,
    ubicacion: 'Oficina de Gerencia',
    valor: 2500000,
    vidaUtil: 5,
    fechaCompra: '2024-02-15',
    descripcion: 'Equipo de cómputo para labores administrativas.',
  },
  {
    codigo: 'ACT-002',
    nombre: 'Monitor LG 24"',
    categoria: 'Monitor',
    marca: 'LG',
    modelo: '24MK430H',
    serie: 'SN-LG-2023-014',
    estado: 'Prestado',
    responsable: 'Carlos Andrés Técnico',
    ubicacion: 'Almacén',
    valor: 620000,
    vidaUtil: 5,
    fechaCompra: '2023-08-10',
    descripcion: 'Monitor LED de 24 pulgadas con entrada HDMI.',
  },
  {
    codigo: 'ACT-003',
    nombre: 'Impresora HP LaserJet',
    categoria: 'Impresora',
    marca: 'HP',
    modelo: 'LaserJet Pro M404dn',
    serie: 'SN-HP-2022-087',
    estado: 'En mantenimiento',
    responsable: null,
    ubicacion: 'Almacén',
    valor: 1450000,
    vidaUtil: 6,
    fechaCompra: '2022-11-03',
    descripcion: 'Impresora láser monocromática para documentos.',
  },
  {
    codigo: 'ACT-004',
    nombre: 'Router TP-Link',
    categoria: 'Redes',
    marca: 'TP-Link',
    modelo: 'Archer AX55',
    serie: 'SN-TPL-2024-032',
    estado: 'Disponible',
    responsable: null,
    ubicacion: 'Oficina de Gerencia',
    valor: 480000,
    vidaUtil: 4,
    fechaCompra: '2024-01-20',
    descripcion: 'Router Wi-Fi 6 para la red administrativa.',
  },
  {
    codigo: 'ACT-005',
    nombre: 'Silla ergonómica',
    categoria: 'Mobiliario',
    marca: 'ErgoLine',
    modelo: 'EL-200',
    serie: 'SN-ERG-2023-055',
    estado: 'Disponible',
    responsable: null,
    ubicacion: 'Comedor',
    valor: 390000,
    vidaUtil: 8,
    fechaCompra: '2023-05-18',
    descripcion: 'Silla con soporte lumbar y altura ajustable.',
  },
  {
    codigo: 'ACT-006',
    nombre: 'Portátil HP ProBook',
    categoria: 'Computador',
    marca: 'HP',
    modelo: 'ProBook 450 G9',
    serie: 'SN-HP-2024-118',
    estado: 'Prestado',
    responsable: 'Marta Lucía Operaria',
    ubicacion: 'Cocina Principal',
    valor: 3200000,
    vidaUtil: 5,
    fechaCompra: '2024-03-07',
    descripcion: 'Portátil para inventario y registro de operaciones.',
  },
];

@Injectable()
export class SeedService implements OnApplicationBootstrap {
  private readonly logger = new Logger(SeedService.name);

  constructor(
    @InjectRepository(Usuario)
    private readonly usuariosRepository: Repository<Usuario>,
    @InjectRepository(Activo)
    private readonly activosRepository: Repository<Activo>,
  ) {}

  async onApplicationBootstrap() {
    await this.crearUsuarioDemo();
    await this.crearActivosDemo();
  }

  private async crearUsuarioDemo() {
    const admin = await this.usuariosRepository.findOne({
      where: { email: 'admin@siga.com' },
    });

    if (admin) {
      return;
    }

    const passwordHash = await bcrypt.hash('admin123', 10);
    await this.usuariosRepository.save(
      this.usuariosRepository.create({
        nombre: 'Administrador SIGA',
        email: 'admin@siga.com',
        passwordHash,
      }),
    );

    this.logger.log('Usuario demo creado: admin@siga.com');
  }

  private async crearActivosDemo() {
    const total = await this.activosRepository.count();

    if (total > 0) {
      return;
    }

    await this.activosRepository.save(
      this.activosRepository.create(ACTIVOS_DEMO),
    );

    this.logger.log(`Activos demo creados: ${ACTIVOS_DEMO.length}`);
  }
}
