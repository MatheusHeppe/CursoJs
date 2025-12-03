// 705.484.450-52 070.987.720-03
class ValidarCPf {
  constructor(cpfEnviado) {
    Object.defineProperty(this, 'cpfLimpo', {
      writable: false,
      enumerable: true,
      configurable: false,
      value: cpfEnviado.replace(/\D+/g, '')
    });
  }

  sequencia() {
    return this.cpfLimpo.charAt(0).repeat(11) === this.cpfLimpo;
  }

  gerarNovoCpf() {
    const cpfSemId = this.cpfLimpo.slice(0, -2);
    const digito1 = ValidarCPf.geraDigito(cpfSemId);
    const digito2 = ValidarCPf.geraDigito(cpfSemId + digito1);
    this.novoCpf = cpfSemId + digito1 + digito2;
  }

  static geraDigito(cpfSemIds) {
    let total = 0;
    let reverso = cpfSemIds.length + 1;

    for (let stringNumerica of cpfSemIds) {
      total += reverso * Number(stringNumerica);
      reverso--;
    }
    const digito = 11 - (total % 11);

    return digito <= 9 ? String(digito) : '0';
  }

  valida() {
    if (!this.cpfLimpo) return;
    if (typeof this.cpfLimpo !== 'string') return "false";
    if (this.cpfLimpo.length !== 11) return false;
    this.gerarNovoCpf()

    return this.novoCpf === this.cpfLimpo;
  }
}

// const validarCpf = new ValidarCPf('070.987.720-03');


// if (validarCpf.valida()) {
//   console.log("CPF válido!");
// } else {
//   console.log("CPF inválido!");
// }