export class ObterProdutoUseCase {
  constructor(repositório) {
    this.repositório = repositório;
  }

  async executar(id) {
    const produto = await this.repositório.obterPorId(id);
    if (!produto) {
      throw new Error('Produto não encontrado');
    }
    return produto;
  }
}