class ValidaFormulario {
    constructor() {
        this.formulario = document.querySelector('.formulario');
        this.eventos();
    }

    eventos() {
        this.formulario.addEventListener('submit', e => {
            this.handleSubmit(e);
        });
    }

    handleSubmit(e) {
        e.preventDefault();

        const camposSaoValidos = this.camposSaoValidos();
        const senhasValidas = this.senhasSaoValidas();

        console.log(camposSaoValidos,senhasValidas);
        if(camposSaoValidos && senhasValidas){
            alert('Formulário enviado.');
            this.formulario.submit();
        }
    }

    senhasSaoValidas() {
        let valid = true;

        const senha = this.formulario.querySelector('.senha');
        const repetirSenha = this.formulario.querySelector('.repetir-senha');

        if (senha.value !== repetirSenha.value) {
            valid = false;

            this.criarErro(senha, "Campos senha e repetir senha precisam ser iguais.");
            this.criarErro(repetirSenha, "Campos senha e repetir senha precisam ser iguais.");
        }

        if (senha.value.length < 6 || senha.value.length > 12) {
            valid = false;

            this.criarErro(senha, "Senha precisa estar entre 6 e 12 caractere.");
        }

        return true;
    }

    camposSaoValidos() {
        let valid = true;

        for (let errorText of this.formulario.querySelectorAll('.error-text')) {
            errorText.remove();
        }

        for (let campo of this.formulario.querySelectorAll('.validar')) {
            if (!campo.value) {
                const label = campo.previousElementSibling.innerText;
                this.criarErro(campo, `Campos "${label}" não pode estra em branco`);
                valid = false;
            }

            if (campo.classList.contains('cpf')) {
                if (!this.validaCPF(campo)) valid = false;
            }

            if (campo.classList.contains('usuario')) {
                if (!this.validaUsuario(campo)) valid = false;
            }

        }

        return valid;
    }

    validaUsuario(campo) {
        const usuario = campo.value;
        let valid = true;

        if (usuario.length < 3 || usuario.length > 12) {
            this.criarErro(campo, "Usuário precisa ter entre 3 e 12 caracteres.");
            valid = false;
        }

        if (!usuario.match(/^[a-zA-Z0-9]+$/g)) {
            this.criarErro(campo, "Nome usuário precisa conter apenas letar e/ou números.");
            valid = false;
        }

        return valid;
    }

    validaCPF(campo) {
        const cpf = new ValidarCPf(campo.value);
        if (!cpf.valida()) {
            this.criarErro(campo, 'CPF inválido');
        }
        return true;
    }

    criarErro(campo, msg) {
        const div = document.createElement('div');

        div.innerHTML = msg;
        div.classList.add('error-text');
        campo.insertAdjacentElement('afterend', div);

    }
}

const valida = new ValidaFormulario();