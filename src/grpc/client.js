import * as grpc from '@grpc/grpc-js';
import * as protoLoader from '@grpc/proto-loader';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const protoPath = path.join(__dirname, '../proto', 'produto.proto');
const packageDefinition = protoLoader.loadSync(protoPath, {
  keepCase: true,
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true
});

const produtoProto = grpc.loadPackageDefinition(packageDefinition).produto;

export const client = new produtoProto.ProdutoService(
  '127.0.0.1:50051',
  grpc.credentials.createInsecure()
);

export function criarProduto(dados) {
  return new Promise((resolve, reject) => {
    client.criar(dados, (err, response) => {
      if (err) reject(err);
      else resolve(response);
    });
  });
}

export function obterProduto(id) {
  return new Promise((resolve, reject) => {
    client.obter({ id }, (err, response) => {
      if (err) reject(err);
      else resolve(response);
    });
  });
}

export function listarProdutos(categoria = '') {
  return new Promise((resolve, reject) => {
    client.listar({ categoria }, (err, response) => {
      if (err) reject(err);
      else resolve(response);
    });
  });
}

export function reduzirEstoque(produtoId, quantidade) {
  return new Promise((resolve, reject) => {
    client.reduzirEstoque({ produtoId, quantidade }, (err, response) => {
      if (err) reject(err);
      else resolve(response);
    });
  });
}

export function deletarProduto(id) {
  return new Promise((resolve, reject) => {
    client.deletar({ id }, (err, response) => {
      if (err) reject(err);
      else resolve(response);
    });
  });
}