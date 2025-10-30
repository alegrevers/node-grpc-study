export class DeletarProdutoUseCase {
  constructor(repositório) {
    this.repositório = repositório;
  }

  async executar(id) {
    await this.repositório.deletar(id);
    return true;
  }
}