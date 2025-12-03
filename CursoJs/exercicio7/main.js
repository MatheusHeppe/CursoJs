const divisivel3 = n => n % 3 === 0;
const divisivel5 = n => n % 5 === 0;
const divisivel5_3 = n => n % 5 === 0 && n % 3 === 0;
const eNumero = n => Number.isInteger(n);

function fizzBuzz(numero){
    if(!eNumero(numero)) return numero;
    if(divisivel5_3(numero)) return 'FizzBuzz';
    if(divisivel3(numero)) return 'Fizz';
    if(divisivel5(numero)) return 'Buzz';
    return numero;
}

for (let index = 0; index <= 100; index++) {
    console.log(index,fizzBuzz(index));
}


