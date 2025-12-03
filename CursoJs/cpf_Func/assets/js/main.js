// 705.484.450-52 070.987.720-03
/*
7x  0x 5x 4x 8x 4x 4x 5x 0x
10  9  8  7  6  5  4  3  2
70  0  40 28 48 20 16 15 0 = 237

11 - (237 % 11) = 5 (Primeiro dígito)
Se o número digito for maior que 9, consideramos 0.

7x  0x 5x 4x 8x 4x 4x 5x 0x 5x
11 10  9  8  7  6  5  4  3  2
77  0  45 32 56 24 20 20 0  10 = 284

11 - (284 % 11) = 2 (Primeiro dígito)
Se o número digito for maior que 9, consideramos 0.
*/


function ValidaCPF(cpfEnviado) {
  Object.defineProperty(this, 'cpfLimpo', {
    enumerable: true,
    get: function() {
      return cpfEnviado.replace(/\D+/g, '');
    }
  });
}

ValidaCPF.prototype.valida = function() {
  if(typeof this.cpfLimpo === 'undefined') return false;
  if(this.cpfLimpo.length !== 11) return false;
  if(this.isSequencia()) return false;

  const cpfParcial = this.cpfLimpo.slice(0, -2);
  const digito1 = this.criaDigito(cpfParcial);
  const digito2 = this.criaDigito(cpfParcial + digito1);

  const novoCpf = cpfParcial + digito1 + digito2;
  return novoCpf === this.cpfLimpo;
};

ValidaCPF.prototype.criaDigito = function(cpfParcial) {
  const cpfArray = Array.from(cpfParcial);

  let regressivo = cpfArray.length + 1;
  const total = cpfArray.reduce((ac, val) => {
    ac += (regressivo * Number(val));
    regressivo--;
    return ac;
  }, 0);

  const digito = 11 - (total % 11);
  return digito > 9 ? '0' : String(digito);
};

ValidaCPF.prototype.isSequencia = function() {
  const sequencia = this.cpfLimpo[0].repeat(this.cpfLimpo.length);
  return sequencia === this.cpfLimpo;
};

const cpf = new ValidaCPF('070.987.720-03');

if(cpf.valida()) {
  console.log('Cpf válido');
} else {
  console.log('Cpf inválido');
}




// // let cpf = '705.484.450-52';
// let cpf = '303.259.310-70';
// let cpfSemId = cpf.slice(0, 11).replace(/\D+/g, "");
// // let cpfSemId = cpf.slice(0, 11).replaceAll(".", "");

// let cpfGerado = '';

// let primero_digito = resultadoCPF(10, cpfSemId);
// let segundo_digito = resultadoCPF(11, cpfSemId + primero_digito);

// function resultadoCPF(contador, cpf) {
//     let total = 0;
//     for (i = 0; i < cpf.length; i++) {
//         total += Number.parseInt(cpf[i]) * (contador - i);
//     }
//     let id = 11 - (total % 11);

//     id = id>9?0:id;
//     return id;
// }


// for (let i = 0; i <= cpfSemId.length - 1; i++) {
//     if (i % 3 == 0 && i != 0 && i != cpfSemId.length) {
//         cpfGerado += cpfSemId[i] = '.';
//     }
//     cpfGerado += cpfSemId[i];
// }
// cpfGerado = `${cpfGerado}-${primero_digito}${segundo_digito}`;

// console.log(`CPF Gerado: ${cpfGerado}`);
// console.log(`CPF Informado: ${cpf}`);
// console.log(`CPF é válido : ${cpf === cpfGerado}`);


