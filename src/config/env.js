import dotenv from 'dotenv';

// Carregar variáveis de ambiente
dotenv.config();

// Validar variáveis obrigatórias
const obrigatorias = [
  'POSTGRES_HOST',
  'POSTGRES_PORT',
  'POSTGRES_DB',
  'POSTGRES_USER',
  'POSTGRES_PASSWORD',
  'MONGO_URI'
];

for (const varivel of obrigatorias) {
  if (!process.env[varivel]) {
    console.error(`❌ Variável de ambiente ausente: ${varivel}`);
    console.error('📝 Crie um arquivo .env na raiz do projeto com:');
    console.error(`   ${varivel}=valor`);
    process.exit(1);
  }
}

export const config = {
  // PostgreSQL
  postgres: {
    host: process.env.POSTGRES_HOST,
    port: parseInt(process.env.POSTGRES_PORT),
    database: process.env.POSTGRES_DB,
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD
  },

  // MongoDB
  mongo: {
    url: process.env.MONGO_URI,
    database: 'trpc_test'
  },

  // Node
  node: {
    env: process.env.NODE_ENV || 'development',
    port: parseInt(process.env.PORT || 3000)
  }
};

console.log('✅ Variáveis de ambiente carregadas');