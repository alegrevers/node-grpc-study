export class ProdutoServiceImpl {
  constructor(container) {
    this.container = container;
  }

  async criar(call, callback) {
    try {
      const useCase = this.container.obter('criarProdutoUseCase');
      const produto = await useCase.executar(call.request);
      callback(null, produto.paraGrpc());
    } catch (erro) {
      callback({
        code: 3, // INVALID_ARGUMENT
        message: erro.message
      });
    }
  }

  async obter(call, callback) {
    try {
      const useCase = this.container.obter('obterProdutoUseCase');
      const produto = await useCase.executar(call.request.id);
      callback(null, produto.paraGrpc());
    } catch (erro) {
      callback({
        code: 5, // NOT_FOUND
        message: erro.message
      });
    }
  }

  async listar(call, callback) {
    try {
      const useCase = this.container.obter('listarProdutosUseCase');
      const filtros = call.request.categoria ? { categoria: call.request.categoria } : {};
      const produtos = await useCase.executar(filtros);
      callback(null, {
        produtos: produtos.map(p => p.paraGrpc())
      });
    } catch (erro) {
      callback({
        code: 3,
        message: erro.message
      });
    }
  }

  async reduzirEstoque(call, callback) {
    try {
      const useCase = this.container.obter('reduzirEstoqueUseCase');
      const produto = await useCase.executar(
        call.request.produtoId,
        call.request.quantidade
      );
      callback(null, produto.paraGrpc());
    } catch (erro) {
      callback({
        code: 3,
        message: erro.message
      });
    }
  }

  async deletar(call, callback) {
    try {
      const useCase = this.container.obter('deletarProdutoUseCase');
      await useCase.executar(call.request.id);
      callback(null, {
        sucesso: true,
        mensagem: 'Produto deletado com sucesso'
      });
    } catch (erro) {
      callback({
        code: 5,
        message: erro.message
      });
    }
  }
}