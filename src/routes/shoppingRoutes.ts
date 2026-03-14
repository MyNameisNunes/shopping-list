import { Router } from 'express';
import express from 'express';
import { body, validationResult } from 'express-validator';
import {
  getItems,
  createItem,
  updateItem,
  deleteItem
} from '../controllers/shoppingController';
/* Verificação de dados de produtos e preços*/
const validate = [
  body('name').isString().withMessage('O nome do item deve ser uma string.'),
  body('quantity').isInt({ min: 1 }).withMessage('A quantidade deve ser um número inteiro maior que 0.')
];

const router = Router();


/* Middleware para validar os dados de entrada*/
export const  createItemValidation = async (req: express.Request, res: express.Response, next: express.NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

router.get('/',validate,     getItems);    // GET    /api/items
router.post('/', validate,     createItem);  // POST   /api/items
router.put('/:id', validate,   updateItem);  // PUT    /api/items/:id
router.delete('/:id', validate, deleteItem); // DELETE /api/items/:id

export default router;
