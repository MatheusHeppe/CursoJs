function meuEscopo(){
    const form = document.querySelector('.form');
    const resultado = document.querySelector('.resultado');
    
    const pessoas = [];

    function recebeEvento (evento){
        evento.preventDefault();
        const nome = form.querySelector('.nome');
        const sobrenome = form.querySelector('.sobrenome');
        const peso = form.querySelector('.peso');
        const altura = form.querySelector('.altura');

        const pessoa = criarPessoa(nome.value, sobrenome.value, peso.value, altura.value);
        
        adicionarArray(pessoa);

        exibirPessoas(pessoa);
        console.log(nome.value, sobrenome.value, peso.value, altura.value);
        console.log(pessoas);
    }

    function criarPessoa(nome,sobrenome,peso,altura){
        return { nome, sobrenome ,peso , altura};
    }

    function adicionarArray(criarPessoa){
        pessoas.push(criarPessoa)
    }

    function exibirPessoas(criarPessoa){
        resultado.innerHTML += `<p>${criarPessoa.nome} ${criarPessoa.sobrenome} ${criarPessoa.peso} ${criarPessoa.altura}</br></p>`;
    }

    form.addEventListener('submit', recebeEvento)

}

meuEscopo();