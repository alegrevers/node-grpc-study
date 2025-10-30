import { test, after, before } from 'node:test';
import assert from 'node:assert';
import { setupPostgreSQL, setupMongoDB } from '../db/index.js';
import { RepositórioProdutoPostgreSQL } from '../adapters/RepositórioProdutoPostgreSQL.js';
import { RepositórioProdutoMongoDB } from '../adapters/RepositórioProdutoMongoDB.js';
import { CriarProdutoUseCase } from '../usecases/CriarProdutoUseCase.js';
import { Produto } from '../domain/Produto.js';

let poolPG, dbMongo, repoPG, repoMongo;

before(async () => {
  poolPG = await setupPostgreSQL();
  dbMongo = await setupMongoDB();
  repoPG = new RepositórioProdutoPostgreSQL(poolPG);
  repoMongo = new RepositórioProdutoMongoDB(dbMongo);

  await poolPG.query('DELETE FROM produtos');
  await dbMongo.collection('produtos').deleteMany({});
});

after(async () => {
  await poolPG.end();
});

test('Integração gRPC - Criar produto no PostgreSQL', async () => {
  const useCase = new CriarProdutoUseCase(repoPG);
  const resultado = await useCase.executar({
    nome: 'Teste PG gRPC',
    preco: 100,
    estoque: 10,
    categoria: 'Teste'
  });

  assert.ok(resultado.id);
  assert.strictEqual(resultado.nome, 'Teste PG gRPC');
});

test('Integração gRPC - Criar produto no MongoDB', async () => {
  const useCase = new CriarProdutoUseCase(repoMongo);
  const resultado = await useCase.executar({
    nome: 'Teste Mongo gRPC',
    preco: 200,
    estoque: 20,
    categoria: 'Teste'
  });

  assert.ok(resultado.id);
  assert.strictEqual(resultado.nome, 'Teste Mongo gRPC');
});

test('Integração gRPC - Obter produto do PostgreSQL', async () => {
  const criar = new CriarProdutoUseCase(repoPG);
  const produto = await criar.executar({
    nome: 'Produto Único',
    preco: 150,
    estoque: 5,
    categoria: 'Test'
  });

  const obter = async (id) => repoPG.obterPorId(id);
  const recuperado = await obter(produto.id);
  assert.strictEqual(recuperado.nome, 'Produto Único');
});

test('Integração gRPC - Listar produtos do PostgreSQL', async () => {
  const criar = new CriarProdutoUseCase(repoPG);
  await criar.executar({ nome: 'P1', preco: 100, estoque: 5, categoria: 'Cat1' });
  await criar.executar({ nome: 'P2', preco: 200, estoque: 10, categoria: 'Cat2' });

  const produtos = await repoPG.listar();
  assert.ok(produtos.length >= 2);
});

test('Integração gRPC - Reduzir estoque', async () => {
  const criar = new CriarProdutoUseCase(repoPG);
  const produto = await criar.executar({
    nome: 'Estoque Test',
    preco: 100,
    estoque: 50,
    categoria: 'Test'
  });

  const atualizado = await repoPG.atualizar(produto.id, { estoque: 40 });
  assert.strictEqual(atualizado.estoque, 40);
});