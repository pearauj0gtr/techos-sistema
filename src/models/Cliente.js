export class Cliente {
  constructor({ id, nome, telefone, documento, email }) {
    Object.assign(this, { id, nome, telefone, documento, email });
  }
}
