class Historico {
    constructor() {
        this.pilha = [];
    }

    paginaAtual() {
        if (this.pilha.length === 0) {
            console.log("Histórico vázio.");
        } else {
            return this.pilha[this.pilha.length - 1];
        }
    }

    visitar(pagina) {
        this.pilha[this.pilha.length] = pagina;
        console.log(`Visitando: ${this.paginaAtual()}`);
    }

    voltar() {
        this.pilha.splice(this.pilha.length - 1, 1);
        this.paginaAtual();
        console.log(`Voltando para: ${this.paginaAtual()}`);
    }
}

const historico = new Historico();

historico.visitar("amazon.com");
historico.visitar("buzzfeed.com");
historico.visitar("classroom.google.com");
historico.visitar("docs.google.com");

historico.voltar();
historico.voltar();
