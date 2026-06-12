function funcionarioFactory(nome, cargo, salario, anosDeExperiencia) {
    return {
        nome,
        cargo,
        salario,
        anosDeExperiencia,
    };
}

function porcentagemBonus(anos) {
    if (anos <= 2) return 5;
    if (anos <= 5) return 10;
    return 15;
}

function calcularBonus(funcionario) {
    const salario = funcionario.salario;
    const porcentagem = porcentagemBonus(funcionario.anosDeExperiencia);

    return salario * (porcentagem / 100);
}

const funcionario1 = funcionarioFactory("Alice", "cargo", 1000, 1);
const funcionario2 = funcionarioFactory("Bob", "cargo", 1000, 3);
const funcionario3 = funcionarioFactory("Carl", "cargo", 1000, 4);
const funcionario4 = funcionarioFactory("Daniela", "cargo", 1000, 6);

console.log(
    "Bonus para " + funcionario1.nome + ": " + calcularBonus(funcionario1),
);
console.log(
    "Bonus para " + funcionario2.nome + ": " + calcularBonus(funcionario2),
);
console.log(
    "Bonus para " + funcionario3.nome + ": " + calcularBonus(funcionario3),
);
console.log(
    "Bonus para " + funcionario4.nome + ": " + calcularBonus(funcionario4),
);
