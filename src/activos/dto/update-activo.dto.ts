import { Type } from 'class-transformer';
import {
  IsDateString,
  IsIn,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';
import { ESTADOS_ACTIVO } from '../activo.constants.js';

export class UpdateActivoDto {
  @IsOptional()
  @IsString({ message: 'El código debe ser texto' })
  @IsNotEmpty({ message: 'El código no puede estar vacío' })
  @MaxLength(20, { message: 'El código no puede superar los 20 caracteres' })
  codigo?: string;

  @IsOptional()
  @IsString({ message: 'El nombre debe ser texto' })
  @IsNotEmpty({ message: 'El nombre no puede estar vacío' })
  @MaxLength(100, { message: 'El nombre no puede superar los 100 caracteres' })
  nombre?: string;

  @IsOptional()
  @IsString({ message: 'La categoría debe ser texto' })
  @IsNotEmpty({ message: 'La categoría no puede estar vacía' })
  @MaxLength(50, { message: 'La categoría no puede superar los 50 caracteres' })
  categoria?: string;

  @IsOptional()
  @IsString({ message: 'La marca debe ser texto' })
  @MaxLength(50, { message: 'La marca no puede superar los 50 caracteres' })
  marca?: string;

  @IsOptional()
  @IsString({ message: 'El modelo debe ser texto' })
  @MaxLength(50, { message: 'El modelo no puede superar los 50 caracteres' })
  modelo?: string;

  @IsOptional()
  @IsString({ message: 'La serie debe ser texto' })
  @MaxLength(80, { message: 'La serie no puede superar los 80 caracteres' })
  serie?: string;

  @IsOptional()
  @IsIn(ESTADOS_ACTIVO, { message: 'El estado no es válido' })
  estado?: string;

  @IsOptional()
  @IsString({ message: 'El responsable debe ser texto' })
  @MaxLength(100, {
    message: 'El responsable no puede superar los 100 caracteres',
  })
  responsable?: string;

  @IsOptional()
  @IsString({ message: 'La ubicación debe ser texto' })
  @IsNotEmpty({ message: 'La ubicación no puede estar vacía' })
  @MaxLength(100, {
    message: 'La ubicación no puede superar los 100 caracteres',
  })
  ubicacion?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'El valor debe ser un número entero' })
  @Min(0, { message: 'El valor no puede ser negativo' })
  valor?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'La vida útil debe ser un número entero' })
  @Min(1, { message: 'La vida útil debe ser mayor que cero' })
  vidaUtil?: number;

  @IsOptional()
  @IsDateString({}, { message: 'La fecha de compra no es válida' })
  fechaCompra?: string;

  @IsOptional()
  @IsString({ message: 'La descripción debe ser texto' })
  @MaxLength(500, {
    message: 'La descripción no puede superar los 500 caracteres',
  })
  descripcion?: string;
}
