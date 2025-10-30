import { NotificadorProduto } from "../ports/NotificadorProduto.js";

export class NotificadorProdutoConsole extends NotificadorProduto {
  async notificarNovoEstoque(produtoId) {
    console.log(`⚠️  Estoque baixo para produto ${produtoId}`);
  }
}