function contatoFactory(nome, telefone, email) {
    return {
        nome,
        telefone,
        email,
    };
}

function exibirContatos(array) {
    array.forEach((contato) => {
        console.log(`${contato.nome}:`);
        console.log(`Telefone: ${contato.telefone}`);
        console.log(`E-mail: ${contato.email}`);
        console.log("---");
    });
}

function buscarContato(array, nome) {
    const resultado = array.filter((contato) => {
        return contato.nome === nome;
    })[0];

    if (resultado) {
        console.log(`Contato ${resultado.nome} encontrado:`);
        console.log(`Telefone: ${resultado.telefone}`);
        console.log(`E-mail: ${resultado.email}`);
        console.log("---");
    } else {
        console.log(`Contato ${nome} não encontrado.`);
    }
}

const array = [
    contatoFactory("Alice", 123, "alice@alice.com"),
    contatoFactory("Bob", 213, "bob@bob.com"),
    contatoFactory("Carlos", 132, "carlos@carlos.com"),
    contatoFactory("Daniela", 331, "daniela@daniela.com"),
];

exibirContatos(array);
buscarContato(array, "Alice");
buscarContato(array, "Emily");
