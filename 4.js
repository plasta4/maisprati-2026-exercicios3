const prompt = require("prompt-sync")();

function exibirInventario(inventario) {
    for (const item in inventario) {
        console.log(item + ": " + inventario[item]);
    }
    console.log("---");
}

function usarItem(inventario) {
    const item = prompt("Digite o item que deseja usar: ");
    if (inventario[item]) {
        console.log("Item usado!");
        inventario[item]--;
    } else {
        console.log("Item esgotado.");
    }
}

const inventario = {
    espada: 1,
    pocao: 5,
    escudo: 2,
};

exibirInventario(inventario);

usarItem(inventario);

exibirInventario(inventario);
