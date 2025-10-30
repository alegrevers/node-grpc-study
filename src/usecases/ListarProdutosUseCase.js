export class ListarProdutosUseCase {
  constructor(repositório) {
    this.repositório = repositório;
  }

  async executar(filtros = {}) {
    return await this.repositório.listar(filtros);
  }
}