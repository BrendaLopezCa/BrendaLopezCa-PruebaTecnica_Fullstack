import { AppDataSource } from '../config/data-source';
import { Products } from '../entities/products';
import { Request, Response } from 'express';


const productRepository = AppDataSource.getRepository(Products);

export class ProductsController {
    // post para crear un producto nuevo
    static async create(req: Request, res: Response) {
        try {
            const product = productRepository.create(req.body);
            await productRepository.save(product);
            return res.status(201).json(product);
        } catch (error) {
            return res.status(500).json({ message: 'Error al crear el producto', error });
        }
    }

    // Get para obtener todos los productos
    static async getAll(req: Request, res: Response) {
        try {
            const products = await productRepository.find();
            return res.status(200).json(products);
        } catch (error) {
            return res.status(500).json({ message: 'Error al obtener los productos', error });
        }
    }

    // get para obtener un producto por su id
    static async getById(req: Request, res: Response) {
        try {
            const product = await productRepository.findOneBy({ id: Number(req.params.id) });
            if (!product) {
                return res.status(404).json({ message: 'Producto no encontrado' });
            }
            return res.status(200).json(product);
        } catch (error) {
            return res.status(500).json({ message: 'Error al obtener el producto', error });
        }
    }

    // put para actualizar un producto por su id
    static async update(req: Request, res: Response) {
        try {
            const product = await productRepository.findOneBy({ id: Number(req.params.id) });
            if (!product) {
                return res.status(404).json({ message: 'Producto no encontrado' });
            }
            productRepository.merge(product, req.body);
            await productRepository.save(product);
            return res.status(200).json(product);
        } catch (error) {
            return res.status(500).json({ message: 'Error al actualizar el producto', error });
        }
    }

    // delete para eliminar un producto
    static async delete(req: Request, res: Response) {
        try {
            const product = await productRepository.findOneBy({ id: Number(req.params.id) });
            if (!product) {
                return res.status(404).json({ message: 'Producto no encontrado' });
            }
            await productRepository.remove(product);
            return res.status(204).send();
        } catch (error) {
            return res.status(500).json({ message: 'Error al eliminar el producto', error });
        }
    }
 }
