const campoBuscar = document.getElementById('campo-busca');
const listaFilmes = document.getElementById('lista-filmes');



const URL_BASE = "https://api.themoviedb.org/3";
const URL_IMAGENS = "https://image.tmdb.org/t/p/w500";

//mostrar todos os resltados buscados
function mostrarResultados(lista) {
    listaFilmes.innerHTML = "";
    lista.forEach(item => {
       //ignora se não tiver imagem
        if(!item.poster_path) {
             return;} // pega a imagem do filme, se tiver, senao ignora o item

        const titulo = item.title || item.name;
        const nota = item.vote_average || "N/A"; // ve as notas para aplicar dentro dos filmes 

        const div = document.createElement("div");
        div.classList.add("filme");

        div.innerHTML = `
            <img src="${URL_IMAGENS + item.poster_path}" alt="${titulo}">
            <div class="info">
            <h3>${titulo}</h3>
            <span> ⭐ ${nota}</span>
            </div>
        `;
        listaFilmes.appendChild(div);
    });
}

//buscar filmes e séries
async function buscarFilmes(termoDigitado) {
    try{
        const resposta = await fetch(
            `${URL_BASE}/search/multi?api_key=${API_KEY}&query=${termoDigitado}&language=pt-BR`
        );
        const dados = await resposta.json(); // converte a resposta para json e os guarda na variavel dados
        mostrarResultados(dados.results); // mostra os resultados usando a função mostrarResultados, passando os resultados da busca
    } catch (erro) {
        console.error("Erro na busca:", erro);
    }
}

//buscar filmes populares
async function buscarFilmesPopulares() {
    try {
        const resposta = await fetch(
            `${URL_BASE}/movie/popular?api_key=${API_KEY}&language=pt-BR`
        );
        const dados = await resposta.json();
        mostrarResultados(dados.results);
    } catch (erro) {
        console.error("Erro ao carregar filmes populares:", erro);
    }
}

// adicionar evento para carregar o conteudo popular assim que a pagina for carregada
window.addEventListener("load", () => {
    buscarFilmesPopulares();
});

//busca em tempo real de filmes e series

campoBuscar.addEventListener("input", () => {
    const termoDigitado = campoBuscar.value.trim();
    if (termoDigitado.length > 2) {
        buscarFilmes(termoDigitado);
    } else {
        buscarFilmesPopulares();
    }
});