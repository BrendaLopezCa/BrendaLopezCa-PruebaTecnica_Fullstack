import { DataSource } from 'typeorm';
import { Users } from '../entities/users';
import 'reflect-metadata'; // Required for TypeORM decorators
import { Products } from '../entities/products';
import { Categories } from '../entities/categories';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost', // Host de la bdd
  port: parseInt(process.env.DB_PORT || '5433'), // Puerto de la base de datos
  username: process.env.DB_USER || 'postgres', // Username de la bdd
  password: process.env.DB_PASS || 'admin', // Password de la bdd
  database: process.env.DB_NAME || 'BDPruebaTecnicaCanopia', // Nombre de la bdd
  entities: [Users, Products, Categories], // Entidades correspondientes
  synchronize: false,
  logging: true
});