function categoriaFactory(planejado, gasto) {
    return {
        planejado,
        gasto,
    };
}

function dentroDoOrcamento(orcamento) {
    for (const categoria in orcamento) {
        if (orcamento[categoria].gasto <= orcamento[categoria].planejado) {
            console.log(categoria + " está dentro do orçamento.");
        } else {
            console.log(categoria + " está fora do orçamento.");
        }
    }
}

function saldoMensal(orcamento) {
    let total = 0;
    for (const categoria in orcamento) {
        total += orcamento[categoria].gasto;
    }

    return total;
}

const orcamentoMensal = {
    alimentacao: categoriaFactory(1000, 1500),
    transporte: categoriaFactory(1000, 1350),
    lazer: categoriaFactory(1000, 100),
    saude: categoriaFactory(200, 100),
};

dentroDoOrcamento(orcamentoMensal);
console.log("Total gasto no mês: " + saldoMensal(orcamentoMensal));
