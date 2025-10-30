export class Produto {
  constructor(id, nome, preco, estoque, categoria) {
    if (!nome || nome.trim().length === 0) {
      throw new Error('Nome é obrigatório');
    }
    if (preco < 0) {
      throw new Error('Preço não pode ser negativo');
    }
    if (estoque < 0) {
      throw new Error('Estoque não pode ser negativo');
    }

    this.id = id;
    this.nome = nome;
    this.preco = preco;
    this.estoque = estoque;
    this.categoria = categoria;
    this.criadoEm = new Date();
  }

  // Método de negócio: reduzir estoque
  reduzirEstoque(quantidade) {
    if (quantidade > this.estoque) {
      throw new Error('Estoque insuficiente');
    }
    this.estoque -= quantidade;
  }

  // Regra: Produto em promoção se preço > 100
  estaEmPromocao() {
    return this.preco > 100;
  }

  // Converter para formato de resposta gRPC
  paraGrpc() {
    return {
      id: String(this.id),
      nome: this.nome,
      preco: this.preco,
      estoque: this.estoque,
      categoria: this.categoria,
      criadoEm: this.criadoEm.toISOString()
    };
  }
}