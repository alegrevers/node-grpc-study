import { MongoClient } from 'mongodb';
import { config } from '../config/env.js';

export async function setupMongoDB() {
  try {
    const client = new MongoClient(config.mongo.url);
    await client.connect();
    
    const db = client.db(config.mongo.database);
    
    // Testar conexão
    await db.admin().ping();
    console.log('✅ Conectado ao MongoDB');

    // Criar collection se não existir
    const collections = await db.listCollections().toArray();
    const colecaoExiste = collections.some(c => c.name === 'produtos');
    
    if (!colecaoExiste) {
      await db.createCollection('produtos');
      console.log('✅ Collection produtos criada');
    } else {
      console.log('✅ Collection produtos verificada');
    }
    
    return db;
  } catch (erro) {
    console.error('❌ Erro MongoDB:', erro.message);
    throw erro;
  }
}