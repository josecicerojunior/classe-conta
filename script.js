class contaBancaria {
  constructor(conta, titular, saldo) {
    this.conta = conta;
    this.titular = titular;
    this.saldo = saldo;
  }

  depositar(valor) {
    if (valor > 0) {
      this.saldo += valor;
      console.log(`Depósito de R$${valor} realizado com sucesso!`);
    }
  }
  consultarSaldo() {
    console.log(
      `Conta: ${this.conta} - Titular: ${this.titular} - Saldo: ${this.saldo}`
    );
  }
}
// Instânciando a classe conta bancária / criando um objeto
const conta1 = new contaBancaria(101, "José", 200);
const conta2 = new contaBancaria(102, "Maria", 100);
const conta3 = new contaBancaria(103, "João", 300);

// acessando os métodos
conta1.consultarSaldo();
conta2.consultarSaldo();
conta3.consultarSaldo();

conta1.depositar(300);
conta1.consultarSaldo();
