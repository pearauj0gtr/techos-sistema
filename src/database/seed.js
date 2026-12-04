import 'dotenv/config';
import bcrypt from 'bcryptjs';
import { getPool, closePool } from '../config/database.js';

try {
  const db = getPool();
  const hash = await bcrypt.hash('TechOS@2026', 10);
  await db.execute(
    `INSERT INTO usuarios (nome, email, senha_hash, perfil)
     VALUES (?, ?, ?, 'ADMIN')
     ON DUPLICATE KEY UPDATE nome=VALUES(nome), senha_hash=VALUES(senha_hash)`,
    ['Administrador TechOS', 'admin@techos.local', hash]
  );
  const [[cliente]] = await db.execute(
    `SELECT id FROM clientes WHERE documento='00000000000' LIMIT 1`
  );
  let clienteId = cliente?.id;
  if (!clienteId) {
    const [r] = await db.execute(
      `INSERT INTO clientes (nome, telefone, documento, email)
       VALUES ('Cliente Demonstração', '(81) 99999-0000', '00000000000', 'cliente@techos.local')`
    );
    clienteId = r.insertId;
  }
  const [[equipamento]] = await db.execute(
    `SELECT id FROM equipamentos WHERE numero_serie='TECHOS-DEMO-001' LIMIT 1`
  );
  if (!equipamento) {
    await db.execute(
      `INSERT INTO equipamentos (cliente_id, modelo, numero_serie, descricao)
       VALUES (?, 'Notebook de Demonstração', 'TECHOS-DEMO-001', 'Equipamento para homologação')`,
      [clienteId]
    );
  }
  console.log('Seed concluído. Login: admin@techos.local | Senha: TechOS@2026');
} catch (e) {
  console.error(e);
  process.exitCode = 1;
} finally {
  await closePool();
}
