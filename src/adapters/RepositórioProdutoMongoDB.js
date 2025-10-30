import { MongoClient, ObjectId } from 'mongodb';
import { RepositórioProduto } from '../ports/RepositórioProduto.js';
import { Produto } from '../domain/Produto.js';


export class RepositórioProdutoMongoDB extends RepositórioProduto {
  constructor(db) {
    super();
    this.db = db;
    this.collection = db.collection('produtos');
  }

  async criar(produto) {
    const resultado = await this.collection.insertOne({
      nome: produto.nome,
      preco: produto.preco,
      estoque: produto.estoque,
      categoria: produto.categoria,
      criadoEm: new Date()
    });
    return new Produto(
      resultado.insertedId,
      produto.nome,
      produto.preco,
      produto.estoque,
      produto.categoria
    );;
  }

  async obterPorId(id) {
    const doc = await this.collection.findOne({ _id: id });
    if (!doc) return null;
    return new Produto(doc._id, doc.nome, doc.preco, doc.estoque, doc.categoria);
  }

  async listar(filtros = {}) {
    const query = filtros.categoria ? { categoria: filtros.categoria } : {};
    const docs = await this.collection.find(query).toArray();
    return docs.map(d => new Produto(d._id, d.nome, d.preco, d.estoque, d.categoria));
  }

  async atualizar(id, dados) {
    const resultado = await this.collection.findOneAndUpdate(
      { _id: id },
      { $set: dados },
      { returnDocument: 'after' }
    );
    if (!resultado.value) return null;
    const d = resultado.value;
    return new Produto(d._id, d.nome, d.preco, d.estoque, d.categoria);
  }

  async deletar(id) {
    await this.collection.deleteOne({ _id: id });
  }
}