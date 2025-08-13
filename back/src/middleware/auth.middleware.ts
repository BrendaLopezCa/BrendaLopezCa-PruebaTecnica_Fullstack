import { Request, Response, NextFunction } from 'express'; // instalar npm i --save-dev @types/express
import jwt from 'jsonwebtoken'; // instalar npm install jsonwebtoken @types/jsonwebtoken

export function authMiddleware(req: Request, res: Response, next: NextFunction) {
    const header = req.headers.authorization;
    if (!header) {
        return res.status(401).json({ message: 'Token requerido' });
    }

    const token = header.split(' ')[1];
    const secret = process.env.JWT_SECRET;
    if (!secret) { // definicion de constante para jwt_secret
        return res.status(500).json({ message: 'JWT_SECRET sin configurar' });
    }
    try {
        const decoded = jwt.verify(token, secret);
        (req as any).user = decoded;
        next();
    } catch (error) {
        return res.status(401).json({ message: 'Token inválido' });
    }
}