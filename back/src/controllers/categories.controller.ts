import { AppDataSource } from "../config/data-source";
import { Categories } from "../entities/categories";
import { Request, Response } from 'express';

const categoriesRepository = AppDataSource.getRepository(Categories);

export class CategoriesController {


    // get para obtener la categoria en base a su id
    static async getById(req: Request, res: Response) {
        try {
            const category = await categoriesRepository.findOneBy({ id: parseInt(req.params.id) });
            if (!category) {
                return res.status(404).json({ message: 'Categoría no encontrada' });
            }
            return res.status(200).json(category);
        } catch (error) {
            return res.status(500).json({ message: 'Error al obtener la categoría', error });
        }
    }
}