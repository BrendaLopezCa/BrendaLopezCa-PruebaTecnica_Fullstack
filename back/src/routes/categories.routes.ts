import { Router } from "express";
import { authMiddleware } from "../middleware/auth.middleware";
import { CategoriesController } from "../controllers/categories.controller";

const router = Router();

router.get('/:id', authMiddleware, CategoriesController.getById);
