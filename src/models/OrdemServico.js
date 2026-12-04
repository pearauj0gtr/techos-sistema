const STATUS_VALIDOS = ['ABERTA', 'EM_ANDAMENTO', 'CONCLUIDA', 'CANCELADA'];

export class OrdemServico {
  constructor(dados) {
    Object.assign(this, dados);
  }
  static validarStatus(status) {
    if (!STATUS_VALIDOS.includes(status)) {
      const erro = new Error('Status inválido. Use ABERTA, EM_ANDAMENTO, CONCLUIDA ou CANCELADA.');
      erro.status = 400;
      throw erro;
    }
  }
}
