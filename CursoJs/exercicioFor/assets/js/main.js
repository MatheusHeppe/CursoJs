const elementos = [
    { tag: 'p', texto: 'Frase 1' },
    { tag: 'div', texto: 'Frase 2' },
    { tag: 'footer', texto: 'Frase 3' },
    { tag: 'section', texto: 'Frase 4' },
];

function Desestrurturacao(elementos) {
    const container = document.querySelector('.container');
    const div = document.createElement('div')

    for (let index = 0; index < elementos.length; index++) {
        let { tag, texto } = elementos[index];

        const tagCriada = document.createElement(tag);
        tagCriada.innerHTML += texto
        div.appendChild(tagCriada);
    }
    container.appendChild(div);
}


Desestrurturacao(elementos);
