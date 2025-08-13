import { AppDataSource } from "../config/data-source";
import { Users } from "../entities/users";
import { Request, Response } from 'express';

const userRepository = AppDataSource.getRepository(Users);

export class UsersController {

    // post para crear un nuevo usuario
    static async create(req: Request, res: Response) {
        try {
            const user = userRepository.create(req.body as Partial<Users>);
            await userRepository.save(user);
            return res.status(201).json(user);
        } catch (error) {
            return res.status(500).json({ message: 'Error al crear el usuario', error });
        }
    }

    // get para obtener todos los usuarios
    static async getAll(req: Request, res: Response) {
        try {
            const users = await userRepository.find();
            return res.status(200).json(users);
        } catch (error) {
            return res.status(500).json({ message: 'Error al obtener los usuarios', error });
        }
    }

    // get para obtener un usuario por su id
    static async getById(req: Request, res: Response) {
        try {
            const user = await userRepository.findOneBy({ id: Number(req.params.id) });
            if (!user) {
                return res.status(404).json({ message: 'Usuario no encontrado' });
            }
            return res.status(200).json(user);
        } catch (error) {
            return res.status(500).json({ message: 'Error al obtener el usuario', error });
        }
    }

    // put para actualizar un usuario
    static async update(req: Request, res: Response) {
        try {
            const user = await userRepository.findOneBy({ id: Number(req.params.id) });
            if (!user) {
                return res.status(404).json({ message: 'Usuario no encontrado' });
            }
            userRepository.merge(user, req.body as Partial<Users>);
            await userRepository.save(user);
            return res.status(200).json(user);
        } catch (error) {
            return res.status(500).json({ message: 'Error al actualizar el usuario', error });
        }
    }

    // delete para eliminar un usuario
    static async delete(req: Request, res: Response) {
        try {
            const user = await userRepository.findOneBy({ id: Number(req.params.id) });
            if (!user) {
                return res.status(404).json({ message: 'Usuario no encontrado' });
            }
            await userRepository.remove(user);
            return res.status(204).send();
        } catch (error) {
            return res.status(500).json({ message: 'Error al eliminar el usuario', error });
        }
    }
}