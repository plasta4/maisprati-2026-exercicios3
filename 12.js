class Node {
    constructor(valor) {
        this.valor = valor;
        this.proximo = null;
    }
}

class Tarefas {
    constructor() {
        this.head = null;
    }

    exibir() {
        if (this.head === null) {
            console.log("Não há tarefas na lista.");
            return;
        }

        let atual = this.head;
        while (atual !== null) {
            console.log(atual.valor);
            atual = atual.proximo;
        }
    }

    adicionar(tarefa) {
        const newNode = new Node(tarefa);

        if (this.head === null) {
            this.head = newNode;
            return;
        }

        let atual = this.head;
        while (atual.proximo !== null) {
            atual = atual.proximo;
        }

        atual.proximo = newNode;
    }

    remover(tarefa) {
        if (this.head === null) {
            console.log("Há nada para remover.");
            return;
        }

        if (this.head.valor === tarefa) {
            this.head = this.head.proximo;
            return;
        }

        let atual = this.head;

        while (atual.proximo !== null && atual.proximo.valor !== tarefa) {
            atual = atual.proximo;
        }

        if (atual.proximo !== null) {
            atual.proximo = atual.proximo.proximo;
        } else {
            console.log("Valor não encontrado na lista.");
        }
    }
}

const lista = new Tarefas();

lista.adicionar("Alongar");
lista.adicionar("Beber água");
lista.adicionar("Calibrar");
lista.adicionar("Desestressar");
lista.exibir();

console.log("---");

lista.remover("Alongar");
lista.remover("Calibrar");
lista.remover("Desestressar");

lista.exibir();
