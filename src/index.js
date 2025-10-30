import * as grpc from '@grpc/grpc-js';
import * as protoLoader from '@grpc/proto-loader';
import path from 'path';
import { fileURLToPath } from 'url';
import { setupPostgreSQL, setupMongoDB } from './db/index.js';
import { Container } from './container/Container.js';
import { RepositórioProdutoPostgreSQL } from './adapters/RepositórioProdutoPostgreSQL.js';
import { RepositórioProdutoMongoDB } from './adapters/RepositórioProdutoMongoDB.js';
import { NotificadorProdutoConsole } from './adapters/NotificadorProdutoConsole.js';
import { CriarProdutoUseCase } from './usecases/CriarProdutoUseCase.js';
import { ObterProdutoUseCase } from './usecases/ObterProdutoUseCase.js';
import { ListarProdutosUseCase } from './usecases/ListarProdutosUseCase.js';
import { ReduzirEstoqueUseCase } from './usecases/ReduzirEstoqueUseCase.js';
import { DeletarProdutoUseCase } from './usecases/DeletarProdutoUseCase.js';
import { ProdutoServiceImpl } from './grpc/ProdutoServiceImpl.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function iniciar() {
  // Conectar aos bancos
  const poolPG = await setupPostgreSQL();
  const dbMongo = await setupMongoDB();

  // Configurar container (IoC - Inversão de Controle)
  const container = new Container();

  // Registrar adaptadores
  container.registrar('repoPG', () => new RepositórioProdutoPostgreSQL(poolPG));
  container.registrar('repoMongo', () => new RepositórioProdutoMongoDB(dbMongo));
  container.registrar('notificador', () => new NotificadorProdutoConsole());

  // Registrar use cases
  container.registrar('criarProdutoUseCase',
    (c) => new CriarProdutoUseCase(c.obter('repoPG'))); // PostgreSQL
  container.registrar('obterProdutoUseCase',
    (c) => new ObterProdutoUseCase(c.obter('repoPG')));
  container.registrar('listarProdutosUseCase',
    (c) => new ListarProdutosUseCase(c.obter('repoPG')));
  container.registrar('reduzirEstoqueUseCase',
    (c) => new ReduzirEstoqueUseCase(c.obter('repoPG'), c.obter('notificador')));
  container.registrar('deletarProdutoUseCase',
    (c) => new DeletarProdutoUseCase(c.obter('repoPG')));

  // Carregar definições proto
  const protoPath = path.join(__dirname, 'proto', 'produto.proto');
  const packageDefinition = protoLoader.loadSync(protoPath, {
    keepCase: true,
    longs: String,
    enums: String,
    defaults: true,
    oneofs: true
  });

  const produtoProto = grpc.loadPackageDefinition(packageDefinition).produto;

  // Criar servidor gRPC
  const server = new grpc.Server();
  server.addService(produtoProto.ProdutoService.service, new ProdutoServiceImpl(container));

  // Iniciar servidor
  server.bindAsync('127.0.0.1:50051', grpc.ServerCredentials.createInsecure(), (err, port) => {
    if (err) throw err;
    console.log(`🚀 Servidor gRPC rodando em 127.0.0.1:${port}`);
    server.start();
  });

  // Graceful shutdown
  process.on('SIGTERM', () => {
    console.log('Encerrando servidor...');
    server.tryShutdown(() => {
      console.log('Servidor encerrado');
      process.exit(0);
    });
  });
}

iniciar().catch(console.error);