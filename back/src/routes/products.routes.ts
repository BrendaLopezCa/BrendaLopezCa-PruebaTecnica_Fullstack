import { authMiddleware } from "../middleware/auth.middleware";
import { ProductsController } from "../controllers/products.controller";
import { Router } from "express";

const router = Router();

router.post('/', authMiddleware, ProductsController.create);
router.get('/', authMiddleware, ProductsController.getAll);
router.get('/:id', authMiddleware, ProductsController.getById);
router.put('/:id', authMiddleware, ProductsController.update);
router.delete('/:id', authMiddleware, ProductsController.delete);
