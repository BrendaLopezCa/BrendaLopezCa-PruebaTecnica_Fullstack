import { Entity, Column, CreateDateColumn, UpdateDateColumn, PrimaryGeneratedColumn } from 'typeorm'; //npm install typeorm reflect-metadata
import { IsNotEmpty, IsBoolean, isNotEmpty } from 'class-validator'; // npm install class-validator
import 'reflect-metadata'; // Required for TypeORM decorators

@Entity('users') // nombre exacto de la tabla en la base de datos
export class Users {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({length: 50})
    @IsNotEmpty()
    username!: string;

    @Column({length: 255})
    @IsNotEmpty()
    password!: string;

    @Column({length: 100})
    @IsNotEmpty()
    email!: string;

    @Column({length: 20})
    @IsNotEmpty()
    role!: string;

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    created_at!: Date;

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP', onUpdate: 'CURRENT_TIMESTAMP' })
    updated_at!: Date;

    @Column({ default: true })
    @IsBoolean()
    status!: boolean;
}

