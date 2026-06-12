function produtoFactory(nome, valor, quantidade) {
    return {
        nome,
        valor,
        quantidade,
    };
}

function exibirTotalPorProduto(estoque) {
    estoque.forEach((produto) => {
        console.log(
            `Total de ${produto.nome}: R$${produto.valor * produto.quantidade}`,
        );
    });
}

function exibirTotalGeral(estoque) {
    const total = estoque.reduce((acumulador, produto) => {
        return acumulador += produto.valor * produto.quantidade;
    }, 0);

    console.log(`Valor total de todo o estoque: R$${total}`)
}

const estoque = [
    produtoFactory("Arroz", 5, 20),
    produtoFactory("Batata", 10, 4),
    produtoFactory("Carne", 15, 2),
];

exibirTotalPorProduto(estoque);
exibirTotalGeral(estoque);