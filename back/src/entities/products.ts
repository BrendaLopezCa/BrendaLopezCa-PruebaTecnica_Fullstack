import { IsBoolean, IsNotEmpty } from 'class-validator';
import 'reflect-metadata'; // Required for TypeORM decorators
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('products') // nombre exacto de la tabla en la base de datos
export class Products {
    
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ length: 100 })
    @IsNotEmpty()
    name!: string;

    @Column({ type: 'text' })
    description!: string;

    @Column({ type: 'decimal', precision: 10, scale: 2 })
    @IsNotEmpty()
    price!: number;

    @Column({ type: 'int' })
    @IsNotEmpty()
    stock!: number;

    @Column({ type: 'int' })
    category_id!: number;

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    created_at!: Date;

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP', onUpdate: 'CURRENT_TIMESTAMP' })
    updated_at!: Date;

    @Column({ default: true })
    @IsBoolean()
    status!: boolean;

}