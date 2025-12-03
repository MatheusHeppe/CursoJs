const relogio = document.querySelector('.relogio');
const iniciar = document.querySelector('.iniciar');
const pausar = document.querySelector('.pausar');
const zerar = document.querySelector('.zerar');

let contadorSegundos = 0;
let contadorMinutos = 0;
let contadorHoras = 0;

let cronometro = NaN;

iniciar.addEventListener('click', function (evento) {
    relogio.style.color = 'rgba(0, 0, 0, 1)';
    Iniciar();
});
pausar.addEventListener('click', function (evento) {

    relogio.style.color = 'rgba(255, 0, 0, 1)';

    setTimeout(function () {
        clearInterval(cronometro);
    }, 0);
});
zerar.addEventListener('click', function (evento) {
    relogio.style.color = 'rgba(0, 0, 0, 1)';
    
    setTimeout(function () {
        clearInterval(cronometro);
    }, 0);
    Zerar();
});

function Zerar() {
    contadorSegundos = 0;
    contadorMinutos = 0;
    contadorHoras = 0;

    ExibirTimer(contadorHoras,contadorMinutos,contadorSegundos);
}

function Iniciar() {
    if(!cronometro){
    cronometro = setInterval(IniciarTimer, 1000);
    }
}


function IniciarTimer() {
    contadorSegundos++;
    if (contadorSegundos >= 60) {
        contadorSegundos = 0;
        contadorMinutos++;
    }
    if (contadorMinutos >= 60) {
        contadorMinutos = 0;
        contadorHoras++;
    }


    ExibirTimer(contadorHoras, contadorMinutos, contadorSegundos);

}

function ExibirTimer(hora, minuto, segundo) {
    let seg = segundo;
    let min = minuto;
    let hor = hora;
    if (segundo < 10) {
        seg = `0${segundo}`;
    }
    if (minuto < 10) {
        min = `0${minuto}`;
    }
    if (hora < 10) {
        hor = `0${hora}`;
    }
    relogio.innerHTML = `${hor}:${min}:${seg}`;
}