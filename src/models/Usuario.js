export class Usuario {
  #senhaHash;
  constructor({ id, nome, email, senhaHash, perfil = 'ATENDENTE' }) {
    this.id = id;
    this.nome = nome;
    this.email = email;
    this.#senhaHash = senhaHash;
    this.perfil = perfil;
  }
  obterHashSenha() { return this.#senhaHash; }
}
