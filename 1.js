function calculaDesconto(preco, desconto) {
    const porcentual = desconto / 100;
    const reducao = preco * porcentual;
    const precoComDesconto = preco - reducao;

    return precoComDesconto;
}

const produto = {
    nome: "Alguma coisa",
    preco: 10,
    categoria: "Alguma categoria",
    quantidade: 1,
};

for (const chave in produto) {
    console.log(chave + ": " + produto[chave]);
}

produto.desconto = 10;

console.log("---");
console.log("Desconto: " + produto.desconto);
console.log(
    "Preço com desconto: " + calculaDesconto(produto.preco, produto.desconto),
);
