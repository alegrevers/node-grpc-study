export class ReduzirEstoqueUseCase {
  constructor(repositório, notificador) {
    this.repositório = repositório;
    this.notificador = notificador;
  }

  async executar(produtoId, quantidade) {
    const produto = await this.repositório.obterPorId(produtoId);
    if (!produto) throw new Error('Produto não encontrado');

    produto.reduzirEstoque(quantidade);
    await this.repositório.atualizar(produtoId, { estoque: produto.estoque });

    if (produto.estoque < 10) {
      await this.notificador.notificarNovoEstoque(produtoId);
    }

    return produto;
  }
}