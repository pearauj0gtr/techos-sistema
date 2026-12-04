import { ClienteModel } from '../models/ClienteModel.js';

export async function listar(req, res, next) {
  try { res.json(await ClienteModel.listar()); } catch (e) { next(e); }
}
export async function criar(req, res, next) {
  try {
    if (!req.body.nome?.trim()) return res.status(400).json({ message: 'O nome do cliente é obrigatório.' });
    res.status(201).json(await ClienteModel.criar(req.body));
  } catch (e) { next(e); }
}
export async function atualizar(req, res, next) {
  try {
    if (!req.body.nome?.trim()) return res.status(400).json({ message: 'O nome do cliente é obrigatório.' });
    const n = await ClienteModel.atualizar(req.params.id, req.body);
    if (!n) return res.status(404).json({ message: 'Cliente não encontrado.' });
    res.json({ message: 'Cliente atualizado.' });
  } catch (e) { next(e); }
}
export async function remover(req, res, next) {
  try {
    const n = await ClienteModel.remover(req.params.id);
    if (!n) return res.status(404).json({ message: 'Cliente não encontrado.' });
    res.status(204).end();
  } catch (e) { next(e); }
}
