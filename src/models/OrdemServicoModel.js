import { getPool } from '../config/database.js';

export const OrdemServicoModel = {
  async listar() {
    const [rows] = await getPool().execute(
      `SELECT os.*, c.nome AS cliente_nome, e.modelo AS equipamento_modelo
       FROM ordens_servico os
       JOIN clientes c ON c.id=os.cliente_id
       JOIN equipamentos e ON e.id=os.equipamento_id
       ORDER BY os.criado_em DESC`
    );
    return rows;
  },
  async criar(d, usuarioId) {
    const [r] = await getPool().execute(
      `INSERT INTO ordens_servico
       (cliente_id, equipamento_id, descricao_defeito, status, criado_por)
       VALUES (?, ?, ?, 'ABERTA', ?)`,
      [d.cliente_id, d.equipamento_id, d.descricao_defeito, usuarioId]
    );
    return { id: r.insertId, ...d, status: 'ABERTA' };
  },
  async atualizar(id, d) {
    const [r] = await getPool().execute(
      'UPDATE ordens_servico SET status=?, descricao_defeito=? WHERE id=?',
      [d.status, d.descricao_defeito, id]
    );
    return r.affectedRows;
  },
  async concluir(id, valor) {
    const conn = await getPool().getConnection();
    try {
      await conn.beginTransaction();
      const [r] = await conn.execute(
        `UPDATE ordens_servico SET status='CONCLUIDA', valor_servico=?, concluido_em=NOW()
         WHERE id=?`,
        [valor, id]
      );
      if (!r.affectedRows) {
        const e = new Error('Ordem de Serviço não encontrada.');
        e.status = 404;
        throw e;
      }
      await conn.commit();
      return true;
    } catch (e) {
      await conn.rollback();
      throw e;
    } finally {
      conn.release();
    }
  },
  async remover(id) {
    const [r] = await getPool().execute('DELETE FROM ordens_servico WHERE id=?', [id]);
    return r.affectedRows;
  }
};
