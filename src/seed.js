import { setupPostgreSQL, setupMongoDB } from './db/index.js';
import { v4 as uuidv4 } from 'uuid';

async function seed() {
  const poolPG = await setupPostgreSQL();
  const dbMongo = await setupMongoDB();

  const produtosFake = [
    { nome: 'Notebook Dell', preco: 3500, estoque: 15, categoria: 'Eletrônicos' },
    { nome: 'Mouse Logitech', preco: 150, estoque: 50, categoria: 'Periféricos' },
    { nome: 'Teclado Mecânico', preco: 450, estoque: 25, categoria: 'Periféricos' },
    { nome: 'Monitor 27"', preco: 1200, estoque: 8, categoria: 'Eletrônicos' },
    { nome: 'Webcam HD', preco: 300, estoque: 40, categoria: 'Periféricos' },
    { nome: 'Headset Gamer', preco: 250, estoque: 30, categoria: 'Áudio' },
    { nome: 'SSD 1TB', preco: 400, estoque: 20, categoria: 'Armazenamento' }
  ];

  // Limpar dados antigos
  await poolPG.query('DELETE FROM produtos');
  await dbMongo.collection('produtos').deleteMany({});

  // PostgreSQL
  for (const produto of produtosFake) {
    await poolPG.query(
      'INSERT INTO produtos (nome, preco, estoque, categoria) VALUES ($1, $2, $3, $4)',
      [produto.nome, produto.preco, produto.estoque, produto.categoria]
    );
  }

  // MongoDB
  const produtosComId = produtosFake.map(p => ({
    ...p,
    criadoEm: new Date()
  }));
  await dbMongo.collection('produtos').insertMany(produtosComId);

  console.log('✅ Dados inseridos com sucesso!');
  await poolPG.end();
}

seed().catch(console.error);