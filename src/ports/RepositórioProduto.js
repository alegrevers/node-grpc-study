export class RepositórioProduto {
  async criar(produto) {
    throw new Error('Implementar em subclasse');
  }
  async obterPorId(id) {
    throw new Error('Implementar em subclasse');
  }
  async listar(filtros = {}) {
    throw new Error('Implementar em subclasse');
  }
  async atualizar(id, dados) {
    throw new Error('Implementar em subclasse');
  }
  async deletar(id) {
    throw new Error('Implementar em subclasse');
  }
}