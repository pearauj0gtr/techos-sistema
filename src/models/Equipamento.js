export class Equipamento {
  constructor({ id, cliente_id, modelo, numero_serie, descricao }) {
    Object.assign(this, { id, cliente_id, modelo, numero_serie, descricao });
  }
}
