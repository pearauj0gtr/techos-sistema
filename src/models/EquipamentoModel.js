import { getPool } from '../config/database.js';

export const EquipamentoModel = {
  async listar() {
    const [rows] = await getPool().execute(
      `SELECT e.*, c.nome AS cliente_nome
       FROM equipamentos e JOIN clientes c ON c.id=e.cliente_id
       ORDER BY e.id DESC`
    );
    return rows;
  },
  async criar(d) {
    const [r] = await getPool().execute(
      'INSERT INTO equipamentos (cliente_id, modelo, numero_serie, descricao) VALUES (?, ?, ?, ?)',
      [d.cliente_id, d.modelo, d.numero_serie || null, d.descricao || null]
    );
    return { id: r.insertId, ...d };
  },
  async remover(id) {
    const [r] = await getPool().execute('DELETE FROM equipamentos WHERE id=?', [id]);
    return r.affectedRows;
  }
};
