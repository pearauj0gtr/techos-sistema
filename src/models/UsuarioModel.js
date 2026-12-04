import { getPool } from '../config/database.js';

export const UsuarioModel = {
  async buscarPorEmail(email) {
    const [rows] = await getPool().execute(
      'SELECT id, nome, email, senha_hash, perfil FROM usuarios WHERE email = ? LIMIT 1',
      [email]
    );
    return rows[0] || null;
  }
};
