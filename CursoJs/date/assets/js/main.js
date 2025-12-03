const date = document.querySelector('#titulo-data');

let dataObj = new Date();

date.innerHTML = `${DiaSemana()}, ${dataObj.getDate()} de ${Ano()} de ${dataObj.getFullYear()} - ${dataObj.getHours()}:${Minutos()} `;

function DiaSemana() {
    let diaSemana;
    switch (dataObj.getDay()) {
        case 0: {
            diaSemana = 'Domingo';
            break;
        }
        case 1: {
            diaSemana = 'Segunda-feira';
            break;
        }
        case 2: {
            diaSemana = 'Terça-feira';
            break;
        }
        case 3: {
            diaSemana = 'Quarta-feira';
            break;
        }
        case 4: {
            diaSemana = 'Quinta-feira';
            break;
        }
        case 5: {
            diaSemana = 'Sexta-feira';
            break;
        }
        case 6: {
            diaSemana = 'Sábado';
            break;
        }
        default: {
            break;
        }
    }
    return diaSemana;
}

function Ano() {
    let ano;
    switch (dataObj.getMonth()) {
        case 0: {
            ano = 'Janeiro';
            break;
        }
        case 1: {
            ano = 'Fevereiro';
            break;
        }
        case 2: {
            ano = 'Março';
            break;
        }
        case 3: {
            ano = 'Abril';
            break;
        }
        case 4: {
            ano = 'Maio';
            break;
        }
        case 5: {
            ano = 'junho';
            break;
        }
        case 6: {
            ano = 'Julho';
            break;
        }
        case 7: {
            ano = 'Agosto';
            break;
        }
        case 8: {
            ano = 'Setembro';
            break;
        }
        case 9: {
            ano = 'Outubro';
            break;
        }
        case 10: {
            ano = 'Novembro';
            break;
        }
        case 11: {
            ano = 'Dezembro';
            break;
        }

        default: {
            break;
        }
    }
    return ano;
}

function Minutos() {
    let minutos;
    if (dataObj.getMinutes() < 10) {
         minutos = `0${dataObj.getMinutes()}`;
    }else{
        minutos =  dataObj.getMinutes();
    }
    return minutos
}




