import { Router } from 'express';
import * as c from '../controllers/clienteController.js';
const router = Router();
router.get('/', c.listar);
router.post('/', c.criar);
router.put('/:id', c.atualizar);
router.delete('/:id', c.remover);
export default router;
