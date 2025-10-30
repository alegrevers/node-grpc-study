import pg from 'pg';
import { RepositórioProduto } from '../ports/RepositórioProduto.js';
import { Produto } from '../domain/Produto.js';
const { Pool } = pg;

export class RepositórioProdutoPostgreSQL extends RepositórioProduto {
  constructor(pool) {
    super();
    this.pool = pool;
  }

  async criar(produto) {
    const result = await this.pool.query(
      'INSERT INTO produtos (nome, preco, estoque, categoria) VALUES ($1, $2, $3, $4) RETURNING *',
      [produto.nome, produto.preco, produto.estoque, produto.categoria]
    );
    // ✅ RETORNAR INSTÂNCIA DE PRODUTO, NÃO OBJETO DO BANCO
    const r = result.rows[0];
    return new Produto(r.id, r.nome, r.preco, r.estoque, r.categoria);
  }

  async obterPorId(id) {
    const result = await this.pool.query(
      'SELECT * FROM produtos WHERE id = $1',
      [id]
    );
    if (result.rows.length === 0) return null;
    const r = result.rows[0];
    return new Produto(r.id, r.nome, r.preco, r.estoque, r.categoria);
  }

  async listar(filtros = {}) {
    let query = 'SELECT * FROM produtos';
    const params = [];

    if (filtros.categoria) {
      query += ' WHERE categoria = $1';
      params.push(filtros.categoria);
    }

    const result = await this.pool.query(query, params);
    return result.rows.map(r => new Produto(r.id, r.nome, r.preco, r.estoque, r.categoria));
  }

  async atualizar(id, dados) {
    const keys = Object.keys(dados);
    const values = Object.values(dados);
    const setClause = keys.map((k, i) => `${k} = $${i + 1}`).join(', ');

    const result = await this.pool.query(
      `UPDATE produtos SET ${setClause} WHERE id = $${keys.length + 1} RETURNING *`,
      [...values, id]
    );
    if (result.rows.length === 0) return null;
    const r = result.rows[0];
    return new Produto(r.id, r.nome, r.preco, r.estoque, r.categoria);
  }

  async deletar(id) {
    await this.pool.query('DELETE FROM produtos WHERE id = $1', [id]);
  }
}