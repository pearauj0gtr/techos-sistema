import { OrdemServico } from '../models/OrdemServico.js';
import { OrdemServicoModel } from '../models/OrdemServicoModel.js';

export async function listar(req, res, next) {
  try { res.json(await OrdemServicoModel.listar()); } catch (e) { next(e); }
}
export async function criar(req, res, next) {
  try {
    const { cliente_id, equipamento_id, descricao_defeito } = req.body;
    if (!cliente_id || !equipamento_id || !descricao_defeito?.trim()) {
      return res.status(400).json({ message: 'Preencha cliente, equipamento e descrição do defeito.' });
    }
    res.status(201).json(await OrdemServicoModel.criar(req.body, req.usuario.id));
  } catch (e) { next(e); }
}
export async function atualizar(req, res, next) {
  try {
    const { status, descricao_defeito } = req.body;
    OrdemServico.validarStatus(status);
    const n = await OrdemServicoModel.atualizar(req.params.id, { status, descricao_defeito });
    if (!n) return res.status(404).json({ message: 'Ordem de Serviço não encontrada.' });
    res.json({ message: 'Ordem de Serviço atualizada.' });
  } catch (e) { next(e); }
}
export async function concluir(req, res, next) {
  try {
    const valor = Number(req.body.valor_servico);
    if (!Number.isFinite(valor) || valor < 0) return res.status(400).json({ message: 'Informe um valor de serviço válido.' });
    await OrdemServicoModel.concluir(req.params.id, valor);
    res.json({ message: 'Ordem de Serviço concluída com sucesso.' });
  } catch (e) { next(e); }
}
export async function remover(req, res, next) {
  try {
    const n = await OrdemServicoModel.remover(req.params.id);
    if (!n) return res.status(404).json({ message: 'Ordem de Serviço não encontrada.' });
    res.status(204).end();
  } catch (e) { next(e); }
}
