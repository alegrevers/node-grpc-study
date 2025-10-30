export class Container {
  constructor() {
    this.registros = {};
    this.instâncias = {};
  }

  registrar(nome, factory) {
    this.registros[nome] = factory;
    this.instâncias[nome] = null;
  }

  obter(nome) {
    if (this.instâncias[nome] !== null && this.instâncias[nome] !== undefined) {
      return this.instâncias[nome];
    }

    if (!this.registros[nome]) {
      throw new Error(`Serviço "${nome}" não registrado`);
    }

    const instância = this.registros[nome](this);
    this.instâncias[nome] = instância;
    return instância;
  }

  limpar() {
    this.instâncias = {};
  }
}