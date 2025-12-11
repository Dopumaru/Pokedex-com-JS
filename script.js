const input = document.getElementById("pokemonInput");
const btnBuscar = document.getElementById("buscarBtn");
const btnPrev = document.getElementById("prevBtn");
const btnNext = document.getElementById("nextBtn");
const resultado = document.getElementById("resultado");

let pokemonAtual = 1;

// --------------------------
// BUSCA PRINCIPAL
// --------------------------

function buscarPokemon(pokemon) {
    fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon}`)
        .then(r => {
            if (!r.ok) throw new Error("Não encontrado");
            return r.json();
        })
        .then(data => {
            pokemonAtual = data.id; // salva para navegação
            mostrarPokemon(data);
        })
        .catch(() => {
            resultado.innerHTML = "<p>Pokémon não encontrado.</p>";
        });
}

// --------------------------
// MOSTRAR INFORMAÇÕES
// --------------------------

function mostrarPokemon(data) {
    const tipos = data.types
        .map(t => `<span class="tipo">${t.type.name}</span>`)
        .join("");

    resultado.innerHTML = `
        <h2>${data.name.toUpperCase()} (#${data.id})</h2>

        <div>
            <img src="${data.sprites.front_default}" alt="${data.name}">
            <img src="${data.sprites.front_shiny}" alt="Shiny ${data.name}">
        </div>

        <h3>Tipo(s):</h3>
        ${tipos}
    `;
}

// --------------------------
// EVENTOS
// --------------------------

btnBuscar.addEventListener("click", () => {
    const p = input.value.toLowerCase().trim();
    if (!p) return;
    buscarPokemon(p);
});

input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        const p = input.value.toLowerCase().trim();
        if (!p) return;
        buscarPokemon(p);
    }
});

// Navegação ANTERIOR
btnPrev.addEventListener("click", () => {
    if (pokemonAtual > 1) {
        buscarPokemon(pokemonAtual - 1);
    }
});

// Navegação PRÓXIMO
btnNext.addEventListener("click", () => {
    buscarPokemon(pokemonAtual + 1);
});

// Carrega o primeiro ao abrir
buscarPokemon(1);
