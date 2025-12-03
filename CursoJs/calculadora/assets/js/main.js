function criaCalculadora() {
    return {
        display: document.querySelector('.display'),



        inicia() {
            this.clickBotoes();
            this.pressionaEnter();

            // this.display.addEventListener('keyUp', e => {
            //     console.log('asdf');
            // });
        },

        pressionaEnter() {
            document.addEventListener('keydown', e => {
                if (e.key === "Enter") {
                    this.realizaConta();
                }

            });
        },

        realizaConta() {
            let conta = this.display.value;

            try {
                conta = eval(conta);
                if (!conta) {
                    alert('Conta inválida');
                    this.clearDisplay();
                    return;
                }
                this.display.value = String(conta);

            } catch (e) {
                alert('Conta inválida');
                return;
            }
        },

        clearDisplay() {
            this.display.value = '';
        },


        apagaUm() {
            this.display.value = this.display.value.slice(0, -1);
        },

        clickBotoes() {
            document.addEventListener('click', e => {
                const el = e.target;

                if (el.classList.contains('btn-num')) {
                    this.btnParaDisplay(el.innerText);
                }
                if (el.classList.contains('btn-clear')) {
                    this.clearDisplay();
                }
                if (el.classList.contains('btn-del')) {
                    this.apagaUm();
                }
                if (el.classList.contains('btn-eq')) {
                    this.realizaConta();
                }


            });
        },

        btnParaDisplay(valor) {
            this.display.value += valor;
        }

    };
}

const calculadora = criaCalculadora();

calculadora.inicia();