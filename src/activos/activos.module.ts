import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Activo } from './activo.entity.js';
import { ActivosController } from './activos.controller.js';
import { ActivosService } from './activos.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([Activo])],
  controllers: [ActivosController],
  providers: [ActivosService],
})
export class ActivosModule {}
