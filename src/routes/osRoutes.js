import { Router } from 'express';
import * as c from '../controllers/osController.js';
const router = Router();
router.get('/', c.listar);
router.post('/', c.criar);
router.put('/:id', c.atualizar);
router.patch('/:id/concluir', c.concluir);
router.delete('/:id', c.remover);
export default router;
