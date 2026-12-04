import { EquipamentoModel } from '../models/EquipamentoModel.js';

export async function listar(req, res, next) {
  try { res.json(await EquipamentoModel.listar()); } catch (e) { next(e); }
}
export async function criar(req, res, next) {
  try {
    const { cliente_id, modelo } = req.body;
    if (!cliente_id || !modelo?.trim()) return res.status(400).json({ message: 'Cliente e modelo são obrigatórios.' });
    res.status(201).json(await EquipamentoModel.criar(req.body));
  } catch (e) { next(e); }
}
export async function remover(req, res, next) {
  try {
    const n = await EquipamentoModel.remover(req.params.id);
    if (!n) return res.status(404).json({ message: 'Equipamento não encontrado.' });
    res.status(204).end();
  } catch (e) { next(e); }
}
