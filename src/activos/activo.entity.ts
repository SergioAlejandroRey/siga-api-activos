import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity({ name: 'activos' })
export class Activo {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true, length: 20 })
  codigo: string;

  @Column({ length: 100 })
  nombre: string;

  @Column({ length: 50 })
  categoria: string;

  @Column({ length: 50, default: '' })
  marca: string;

  @Column({ length: 50, default: '' })
  modelo: string;

  @Column({ length: 80, default: '' })
  serie: string;

  @Column({ length: 30, default: 'Disponible' })
  estado: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  responsable: string | null;

  @Column({ length: 100 })
  ubicacion: string;

  @Column({ type: 'int', default: 0 })
  valor: number;

  @Column({ name: 'vida_util', type: 'int', default: 1 })
  vidaUtil: number;

  @Column({ name: 'fecha_compra', type: 'date' })
  fechaCompra: string;

  @Column({ type: 'text', nullable: true })
  descripcion: string | null;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
