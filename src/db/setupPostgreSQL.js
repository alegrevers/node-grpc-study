import pg from 'pg';
import { config } from '../config/env.js';

const { Pool } = pg;

export async function setupPostgreSQL() {
  const pool = new Pool(config.postgres);

  try {
    // Testar conexão
    await pool.query('SELECT 1');
    console.log('✅ Conectado ao PostgreSQL');

    // Criar tabela
    await pool.query(`
      CREATE TABLE IF NOT EXISTS produtos (
        id SERIAL PRIMARY KEY,
        nome VARCHAR(255) NOT NULL,
        preco DECIMAL(10, 2) NOT NULL,
        estoque INTEGER NOT NULL,
        categoria VARCHAR(100),
        criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    
    console.log('✅ Tabela produtos criada/verificada');
    return pool;
  } catch (erro) {
    console.error('❌ Erro PostgreSQL:', erro.message);
    throw erro;
  }
}