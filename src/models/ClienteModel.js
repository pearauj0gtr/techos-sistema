import { getPool } from '../config/database.js';

export const ClienteModel = {
  async listar() {
    const [rows] = await getPool().execute('SELECT * FROM clientes ORDER BY id DESC');
    return rows;
  },
  async criar(d) {
    const [r] = await getPool().execute(
      'INSERT INTO clientes (nome, telefone, documento, email) VALUES (?, ?, ?, ?)',
      [d.nome, d.telefone || null, d.documento || null, d.email || null]
    );
    return { id: r.insertId, ...d };
  },
  async atualizar(id, d) {
    const [r] = await getPool().execute(
      'UPDATE clientes SET nome=?, telefone=?, documento=?, email=? WHERE id=?',
      [d.nome, d.telefone || null, d.documento || null, d.email || null, id]
    );
    return r.affectedRows;
  },
  async remover(id) {
    const [r] = await getPool().execute('DELETE FROM clientes WHERE id=?', [id]);
    return r.affectedRows;
  }
};
