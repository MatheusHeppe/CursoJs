const nome = "Matheus Henrique";
const sobrenome = "Santana";
const peso = "80";
const idade = 20;
const altura = "1.75";
let imc; // peso / (altura * altura)
let anoNascimento;

anoNascimento = 2025 - idade;
imc =  peso / (altura*altura); 

// console.log( nome, sobrenome, "tem", idade, "pesa", peso, "Kg");
// console.log("tem", altura, "de altura e seu IMC é de", imc);
// console.log(nome,"nasceu em", anoNascimento)

console.log(`${nome} ${sobrenome} tem ${idade} pesa ${peso} Kg`);
console.log(`Tem ${altura} de altura e seu IMC é de ${imc}`);
console.log(`${nome} nasceu em ${anoNascimento}`);