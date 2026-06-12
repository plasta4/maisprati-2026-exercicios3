function musicaFactory(titulo, artista, duracao) {
    return {
        titulo,
        artista,
        duracao,
    };
}

function formatarDuracao(duracao) {
    const minutos = Math.floor(duracao / 60);
    const segundos = duracao % 60;
    return `${minutos}:${segundos}`;
}

function exibirMusicas(array) {
    for (const musica of array){
        const duracaoFormatada = formatarDuracao(musica.duracao);
        console.log(`${musica.artista} - ${musica.titulo} (${duracaoFormatada})`)
    }
}

const array = [
    musicaFactory("August Moon", "Gregory & the Hawk", 179),
    musicaFactory("Genesis", "Deftones", 318),
    musicaFactory("... Like Clockwork", "Queens of the Stone Age", 325),
    musicaFactory("Intro", "clipping.", 52),
];

exibirMusicas(array);