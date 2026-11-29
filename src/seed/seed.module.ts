import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Activo } from '../activos/activo.entity.js';
import { Usuario } from '../usuarios/usuario.entity.js';
import { SeedService } from './seed.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([Usuario, Activo])],
  providers: [SeedService],
})
export class SeedModule {}
