import { Router } from "express";
import { authMiddleware } from "../middleware/auth.middleware";
import { UsersController } from "../controllers/users.controller";

const router = Router();

router.get('/', authMiddleware, UsersController.getAll);
router.get('/:id', authMiddleware, UsersController.getById);
router.post('/', authMiddleware, UsersController.create);
router.put('/:id', authMiddleware, UsersController.update);
router.delete('/:id', authMiddleware, UsersController.delete);
