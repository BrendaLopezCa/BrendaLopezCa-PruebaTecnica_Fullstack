import { IsBoolean, IsNotEmpty } from "class-validator";
import { Column, Entity, PrimaryGeneratedColumn } from "typeorm"; // Required for TypeORM decorators

@Entity('categories') // nombre exacto de la tabla en la base de datos
export class Categories {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ length: 100 })
    @IsNotEmpty()
    name!: string;

    @Column({ type: 'text' })
    description!: string;

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    created_at!: Date;

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP', onUpdate: 'CURRENT_TIMESTAMP' })
    updated_at!: Date;

    @Column({ default: true })
    @IsBoolean()
    status!: boolean;
}