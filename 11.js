class Atendimento {
    constructor() {
        this.fila = [];
    }

    exibirFila(){
        console.table(this.fila);
    }

    chegarPaciente(nome){
        this.fila[this.fila.length] = nome;
        this.exibirFila()
    }

    chamarProximo(){
        this.fila.splice(0, 1);
        this.exibirFila();
    }
}

const fila = new Atendimento();

fila.chegarPaciente("Alice");
fila.chegarPaciente("Bob");
fila.chegarPaciente("Carlos");
fila.chegarPaciente("Daniela");
fila.chegarPaciente("Emily");

fila.chamarProximo();
fila.chamarProximo();