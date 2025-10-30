import { test } from 'node:test';
import assert from 'node:assert';
import { Produto } from './Produto.js';

test('Produto - Criar com dados válidos', () => {
  const produto = new Produto('uuid-1', 'Notebook', 3000, 10, 'Eletrônicos');
  assert.strictEqual(produto.nome, 'Notebook');
  assert.strictEqual(produto.preco, 3000);
});

test('Produto - Erro ao criar com nome vazio', () => {
  assert.throws(
    () => new Produto('uuid-1', '', 3000, 10, 'Eletrônicos'),
    /Nome é obrigatório/
  );
});

test('Produto - Reduzir estoque', () => {
  const produto = new Produto('uuid-1', 'Mouse', 150, 50, 'Periféricos');
  produto.reduzirEstoque(10);
  assert.strictEqual(produto.estoque, 40);
});

test('Produto - Erro ao reduzir estoque insuficiente', () => {
  const produto = new Produto('uuid-1', 'Mouse', 150, 5, 'Periféricos');
  assert.throws(
    () => produto.reduzirEstoque(10),
    /Estoque insuficiente/
  );
});

test('Produto - Converter para gRPC', () => {
  const produto = new Produto('uuid-1', 'Notebook', 3000, 10, 'Eletrônicos');
  const grpc = produto.paraGrpc();
  assert.strictEqual(grpc.id, 'uuid-1');
  assert.strictEqual(grpc.nome, 'Notebook');
});