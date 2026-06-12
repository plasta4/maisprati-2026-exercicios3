function alunoFactory(nome, nota) {
    return {
        nome,
        nota,
    };
}

function classificarAluno(aluno) {
    if (aluno.nota < 6) return "Reprovado";
    if (aluno.nota < 8) return "Recuperação";
    return "Aprovado";
}

function calcularMedias(array) {
    let notaTotalAprovados = 0;
    let contadorAprovados = 0;
    let notaTotalReprovados = 0;
    let contadorReprovados = 0;

    array.forEach((aluno) => {
        if (aluno.nota >= 8) {
            notaTotalAprovados += aluno.nota;
            contadorAprovados++;
        }
        if (aluno.nota < 6) {
            notaTotalReprovados += aluno.nota;
            contadorReprovados++;
        }
    });

    const mediaAprovados = notaTotalAprovados / contadorAprovados;
    const mediaReprovados = notaTotalReprovados / contadorReprovados;

    console.log(`Média dos aprovados: ${mediaAprovados}`);
    console.log(`Média dos reprovados: ${mediaReprovados}`);
}

const array = [
    alunoFactory("Alice", 10),
    alunoFactory("Bob", 3),
    alunoFactory("Carlos", 7),
    alunoFactory("Daniela", 5),
    alunoFactory("Emily", 9),
    alunoFactory("Frankie", 0),
];

for (const aluno of array) {
    console.log(`Aluno ${aluno.nome}: ${classificarAluno(aluno)}`);
}

calcularMedias(array);
