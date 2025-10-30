import { Produto } from '../domain/Produto.js';

export class CriarProdutoUseCase {
  constructor(repositório) {
    this.repositório = repositório;
  }

  async executar(dados) {
    const produto = new Produto(
      null,
      dados.nome,
      dados.preco,
      dados.estoque,
      dados.categoria
    );
    return this.repositório.criar(produto);
  }
}