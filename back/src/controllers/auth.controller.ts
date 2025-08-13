import { AppDataSource } from "../config/data-source";
import { Users } from "../entities/users";
import { Request, Response } from 'express';
import * as bcrypt from 'bcrypt'; // instalar npm install bcrypt y npm install --save-dev @types/bcrypt para encriptacion de password
import * as jwt from 'jsonwebtoken'; // instalar npm install jsonwebtoken @types/jsonwebtoken

export class AuthController {
    static async login(req: Request, res: Response) {
        const { email, password } = req.body;
        
        if(!email || !password){ // Validación de envío de datos de correo y password
            return res.status(400).json({ message: 'Email y contraseña son requeridos' });
        }

        try {
            const userRepository = AppDataSource.getRepository(Users);
            const user = await userRepository.findOneBy({ email });

            if (!user) {
                return res.status(404).json({ message: 'Usuario no encontrado' });
            }

            // Se comparan contraseñas
            const isPasswordValid = await bcrypt.compare(password, user.password);
            if(!isPasswordValid) {
                return res.status(401).json({ message: 'Contraseña incorrecta' });
            }

            const secret = process.env.JWT_SECRET || 'default_secret';

            const token = jwt.sign({ id: user.id, email: user.email }, secret, {
                expiresIn: '5m' // expiración de 5 mins
            });

            return res.status(200).json({ token });
        } catch (error) {
            console.error('Error en el login:', error);
            return res.status(500).json({ message: 'Error en el servidor' });
        }
    }  
}