function personagemFactory(nome, vida, ataque, defesa) {
    return {
        nome,
        vida,
        ataque,
        defesa,
    };
}

function exibirPersonagem(personagem) {
    for (const chave in personagem) {
        console.log(chave + ": " + personagem[chave]);
    }
    console.log("---");
}

function calcularNivelDePoder(personagem) {
    return personagem.vida + personagem.ataque + personagem.defesa;
}

const personagem1 = personagemFactory("Alice", 10, 10, 10);
const personagem2 = personagemFactory("Bob", 10, 10, 10);

exibirPersonagem(personagem1);
exibirPersonagem(personagem2);

const poder1 = calcularNivelDePoder(personagem1);
const poder2 = calcularNivelDePoder(personagem2);

if (poder1 > poder2) {
    console.log(personagem1.nome + " venceu!");
}
if (poder1 === poder2) {
    console.log("Empate...");
}
if (poder1 < poder2) {
    console.log(personagem2.nome + " venceu!");
}
