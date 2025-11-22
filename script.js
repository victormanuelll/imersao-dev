let cardContainer = document.querySelector(".card-container");
const loader = document.querySelector('.loader-container');

// Funções para controlar o loader
function showLoader() {
    if (loader) loader.classList.remove('hidden');
}

function hideLoader() {
    if (loader) loader.classList.add('hidden');
}

// Esconde o loader inicial quando a página estiver totalmente carregada
window.onload = () => {
    hideLoader();
};
let dados = [];
// Lista de jogadores atualizada conforme a fonte fornecida.
const elencoAtual = [
    { nome: "Anthoni", posicao: "Goleiro", link: "https://www.transfermarkt.com.br/schnellsuche/ergebnis/schnellsuche?query=anthoni" },
    { nome: "Sergio Rochet", posicao: "Goleiro", link: "https://pt.wikipedia.org/wiki/Sergio_Rochet" },
    { nome: "Ivan", posicao: "Goleiro", link: "https://pt.wikipedia.org/wiki/Ivan_Quaresta_da_Silva" },
    { nome: "Kauan", posicao: "Goleiro", link: "https://www.transfermarkt.com.br/schnellsuche/ergebnis/schnellsuche?query=kauan" },

    { nome: "Vitão", posicao: "Zagueiro", link: "https://pt.wikipedia.org/wiki/Vitor_Eduardo_da_Silva_Matos" },
    { nome: "Victor Gabriel", posicao: "Zagueiro", link: "https://www.transfermarkt.com.br/schnellsuche/ergebnis/schnellsuche?query=victor-gabriel" },
    { nome: "Clayton", posicao: "Zagueiro", link: "https://www.transfermarkt.com.br/schnellsuche/ergebnis/schnellsuche?query=clayton-sampaio" },
    { nome: "Juninho", posicao: "Zagueiro", link: "https://www.transfermarkt.com.br/schnellsuche/ergebnis/schnellsuche?query=juninho" },
    { nome: "Gabriel Mercado", posicao: "Zagueiro", link: "https://pt.wikipedia.org/wiki/Gabriel_Mercado" },

    { nome: "Alexandro Bernabei", posicao: "Lateral", link: "https://pt.wikipedia.org/wiki/Alexandro_Bernabei" }, // Lateral Esq.
    { nome: "Bruno Gomes", posicao: "Lateral", link: "https://pt.wikipedia.org/wiki/Bruno_Gomes_da_Silva" }, // Lateral Dir.
    { nome: "Braian Aguirre", posicao: "Lateral", link: "https://pt.wikipedia.org/wiki/Braian_Aguirre" }, // Lateral Dir.
    { nome: "Alan Benítez", posicao: "Lateral", link: "https://pt.wikipedia.org/wiki/Alan_Ben%C3%ADtez" }, // Lateral Dir.

    { nome: "Thiago Maia", posicao: "Volante", link: "https://pt.wikipedia.org/wiki/Thiago_Maia" },
    { nome: "Luis Otávio", posicao: "Volante", link: "https://www.transfermarkt.com.br/schnellsuche/ergebnis/schnellsuche?query=luis-otavio" },
    { nome: "Ronaldo", posicao: "Volante", link: "https://pt.wikipedia.org/wiki/Ronaldo_Henrique_Ferreira_da_Silva" },
    { nome: "Richard", posicao: "Volante", link: "https://pt.wikipedia.org/wiki/Richard_Candido_Coelho" },

    { nome: "Alan Rodríguez", posicao: "Meio-campista", link: "https://www.transfermarkt.com.br/schnellsuche/ergebnis/schnellsuche?query=alan-rodriguez" }, // Meia Central
    { nome: "Bruno Henrique", posicao: "Volante", link: "https://pt.wikipedia.org/wiki/Bruno_Henrique_Corsini" },
    { nome: "Alan Patrick", posicao: "Meio-campista", link: "https://pt.wikipedia.org/wiki/Alan_Patrick_Louren%C3%A7o" }, // Meia Ofensivo
    { nome: "Óscar Romero", posicao: "Meio-campista", link: "https://pt.wikipedia.org/wiki/%C3%93scar_Romero_(futebolista)" }, // Meia Ofensivo
    { nome: "Yago Noal", posicao: "Meio-campista", link: "https://www.transfermarkt.com.br/schnellsuche/ergebnis/schnellsuche?query=yago-noal" }, // Meia Ofensivo

    { nome: "Vitinho", posicao: "Atacante", link: "https://pt.wikipedia.org/wiki/Vitor_Hugo_Naum_dos_Santos" }, // Ponta Esquerda
    { nome: "Johan Carbonero", posicao: "Atacante", link: "https://pt.wikipedia.org/wiki/Johan_Carbonero" }, // Ponta Esquerda
    { nome: "Gustavo Prado", posicao: "Atacante", link: "https://www.transfermarkt.com.br/schnellsuche/ergebnis/schnellsuche?query=gustavo-prado" }, // Ponta Direita
    { nome: "Bruno Tabata", posicao: "Atacante", link: "https://pt.wikipedia.org/wiki/Bruno_Tabata" }, // Ponta Direita
    { nome: "Ricardo Mathias", posicao: "Atacante", link: "https://www.transfermarkt.com.br/schnellsuche/ergebnis/schnellsuche?query=ricardo-mathias" }, // Centroavante
    { nome: "Rafael Borré", posicao: "Atacante", link: "https://pt.wikipedia.org/wiki/Rafael_Santos_Borr%C3%A9" }, // Centroavante
    { nome: "Lucca Drummond", posicao: "Atacante", link: "https://pt.wikipedia.org/wiki/Lucca_Drummond" } // Centroavante
];

const comissaoTecnica = [
    { nome: "Ramón Díaz", funcao: "Técnico" },
    { nome: "Emiliano Díaz", funcao: "Auxiliar Técnico" },
    { nome: "Osmar Ferreyra", funcao: "Auxiliar Técnico" },
    { nome: "Bruno Urribarri", funcao: "Auxiliar Técnico" },
    { nome: "Pablo Fernandez", funcao: "Preparador Físico" },
    { nome: "Diego Pereira", funcao: "Preparador Físico" },
    { nome: "Aparecido Donizete", funcao: "Preparador de Goleiros" },
    { nome: "Juan Romanazzi", funcao: "Auxiliar de Preparação de Goleiros" },
    { nome: "João Goulart", funcao: "Analista de Desempenho" },
    { nome: "Leonardo Martins", funcao: "Analista de Desempenho" },
    { nome: "Youssef Kanaan", funcao: "Fisiologista" },
    { nome: "Yuri Salenave", funcao: "Fisiologista" },
    { nome: "Manoel Shamah", funcao: "Nutricionista" },
    { nome: "Felipe Ribeiro", funcao: "Nutricionista" }
];

const titulos = [
    { ano: 1927, nome: "Campeonato Gaúcho" },
    { ano: 1934, nome: "Campeonato Gaúcho" },
    { ano: 1940, nome: "Campeonato Gaúcho" },
    { ano: 1941, nome: "Campeonato Gaúcho" },
    { ano: 1942, nome: "Campeonato Gaúcho" },
    { ano: 1943, nome: "Campeonato Gaúcho" },
    { ano: 1944, nome: "Campeonato Gaúcho" },
    { ano: 1945, nome: "Campeonato Gaúcho" },
    { ano: 1947, nome: "Campeonato Gaúcho" },
    { ano: 1948, nome: "Campeonato Gaúcho" },
    { ano: 1950, nome: "Campeonato Gaúcho" },
    { ano: 1951, nome: "Campeonato Gaúcho" },
    { ano: 1952, nome: "Campeonato Gaúcho" },
    { ano: 1953, nome: "Campeonato Gaúcho" },
    { ano: 1955, nome: "Campeonato Gaúcho" },
    { ano: 1961, nome: "Campeonato Gaúcho" },
    { ano: 1969, nome: "Campeonato Gaúcho" },
    { ano: 1970, nome: "Campeonato Gaúcho" },
    { ano: 1971, nome: "Campeonato Gaúcho" },
    { ano: 1972, nome: "Campeonato Gaúcho" },
    { ano: 1973, nome: "Campeonato Gaúcho" },
    { ano: 1974, nome: "Campeonato Gaúcho" },
    { ano: 1975, nome: "Campeonato Brasileiro" },
    { ano: 1975, nome: "Campeonato Gaúcho" },
    { ano: 1976, nome: "Campeonato Brasileiro" },
    { ano: 1976, nome: "Campeonato Gaúcho" },
    { ano: 1978, nome: "Campeonato Gaúcho" },
    { ano: 1979, nome: "Campeonato Brasileiro (Invicto)" },
    { ano: 1981, nome: "Campeonato Gaúcho" },
    { ano: 1982, nome: "Campeonato Gaúcho" },
    { ano: 1983, nome: "Campeonato Gaúcho" },
    { ano: 1984, nome: "Campeonato Gaúcho" },
    { ano: 1991, nome: "Campeonato Gaúcho" },
    { ano: 1992, nome: "Copa do Brasil" },
    { ano: 1992, nome: "Campeonato Gaúcho" },
    { ano: 1994, nome: "Campeonato Gaúcho" },
    { ano: 1997, nome: "Campeonato Gaúcho" },
    { ano: 2006, nome: "Copa do Mundo de Clubes FIFA" },
    { ano: 2006, nome: "Copa Libertadores da América" },
    { ano: 2008, nome: "Copa Sul-Americana (Invicto)" },
    { ano: 2010, nome: "Copa Libertadores da América" },
    { ano: 2011, nome: "Recopa Sul-Americana" },
];

function mostrarElencoAtual() {
    showLoader();

    cardContainer.innerHTML = ""; // Limpa o conteúdo atual do container

    // 1. Agrupa os jogadores pela sua posição
    const jogadoresPorPosicao = elencoAtual.reduce((acc, jogador) => {
        const { posicao } = jogador;
        if (!acc[posicao]) {
            acc[posicao] = [];
        }
        acc[posicao].push(jogador);
        return acc;
    }, {});

    // 2. Define a ordem de exibição das posições
    const ordemPosicoes = ["Goleiro", "Zagueiro", "Lateral", "Volante", "Meio-campista", "Atacante"];

    // 3. Cria os blocos para cada posição
    for (const posicao of ordemPosicoes) {
        if (jogadoresPorPosicao[posicao]) {
            const tituloPosicao = document.createElement('h3');
            tituloPosicao.classList.add('posicao-titulo');
            // Adiciona 's' para pluralizar, exceto para posições que já terminam com 's'
            tituloPosicao.textContent = posicao.endsWith('s') ? posicao : `${posicao}s`;
            cardContainer.appendChild(tituloPosicao);

            const listaJogadores = document.createElement('ul');
            listaJogadores.classList.add('elenco-lista');
            jogadoresPorPosicao[posicao].forEach(jogador => {
                // Agora usa o link direto da Wikipedia ou do Transfermarkt
                listaJogadores.innerHTML += `<li><a href="${jogador.link}" target="_blank" class="player-link">${jogador.nome}</a></li>`;
            });
            cardContainer.appendChild(listaJogadores);
        }
    }

    // Esconde o loader após um pequeno intervalo para garantir a renderização
    setTimeout(hideLoader, 200);
}

function mostrarComissaoTecnica() {
    showLoader();

    cardContainer.innerHTML = ""; // Limpa o conteúdo atual

    const membrosPorFuncao = comissaoTecnica.reduce((acc, membro) => {
        const { funcao } = membro;
        if (!acc[funcao]) {
            acc[funcao] = [];
        }
        acc[funcao].push(membro);
        return acc;
    }, {});

    // Ordem de exibição das funções
    const ordemFuncoes = ["Técnico", "Auxiliar Técnico", "Preparador Físico", "Preparador de Goleiros", "Auxiliar de Preparação de Goleiros", "Analista de Desempenho", "Fisiologista", "Nutricionista"];

    for (const funcao of ordemFuncoes) {
        if (membrosPorFuncao[funcao]) {
            const tituloFuncao = document.createElement('h3');
            tituloFuncao.classList.add('posicao-titulo');
            // Adiciona 's' para pluralizar, se necessário
            tituloFuncao.textContent = membrosPorFuncao[funcao].length > 1 ? `${funcao}s` : funcao;
            cardContainer.appendChild(tituloFuncao);

            const listaMembros = document.createElement('ul');
            listaMembros.classList.add('elenco-lista');
            membrosPorFuncao[funcao].forEach(membro => listaMembros.innerHTML += `<li>${membro.nome}</li>`);
            cardContainer.appendChild(listaMembros);
        }
    }

    // Esconde o loader após um pequeno intervalo
    setTimeout(hideLoader, 200);
}

function mostrarTitulos() {
    showLoader();
    cardContainer.innerHTML = ""; // Limpa o conteúdo atual

    // Agrupa os títulos por década
    const titulosPorDecada = titulos.reduce((acc, titulo) => {
        const decada = Math.floor(titulo.ano / 10) * 10;
        if (!acc[decada]) {
            acc[decada] = [];
        }
        acc[decada].push(titulo);
        return acc;
    }, {});

    // Ordena as décadas em ordem decrescente
    const decadasOrdenadas = Object.keys(titulosPorDecada).sort((a, b) => b - a);

    for (const decada of decadasOrdenadas) {
        const tituloDecada = document.createElement('h3');
        tituloDecada.classList.add('posicao-titulo'); // Reutilizando a classe de título
        tituloDecada.textContent = `Década de ${decada}`;
        cardContainer.appendChild(tituloDecada);

        const listaTitulos = document.createElement('ul');
        listaTitulos.classList.add('elenco-lista'); // Reutilizando a classe de lista
        titulosPorDecada[decada].forEach(titulo => listaTitulos.innerHTML += `<li><strong>${titulo.ano}</strong> - ${titulo.nome}</li>`);
        cardContainer.appendChild(listaTitulos);
    }

    // Esconde o loader após um pequeno intervalo
    setTimeout(hideLoader, 200);
}

function mostrarHino() {
    showLoader();
    cardContainer.innerHTML = `
        <div class="hino-container">
            <h3 class="posicao-titulo">Hino do Clube (Celeiro de Ases)</h3>
            <div class="hino-content">
                <div class="hino-video">
                    <iframe width="560" height="315" src="https://www.youtube.com/embed/acJJe6x3dFQ" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                </div>
                <div class="hino-letra">
                    <p>Glória do desporto nacional<br>Oh, Internacional<br>Que eu vivo a exaltar</p>
                    <p>Levas a plagas distantes<br>Feitos relevantes<br>Vives a brilhar</p>
                    <p>Correm os anos, surge o amanhã<br>Radioso de luz, varonil<br>Segue a tua senda de vitórias<br>Colorado das glórias<br>Orgulho do Brasil</p>
                    <p>É teu passado alvirrubro<br>Um livro de honra e de glórias<br>Sem par<br>Oh, Internacional, dos gramados do Brasil<br>És o mais popular</p>
                    <p>Clube do povo do Rio Grande do Sul<br>Oh, meu Internacional<br>Fico ao teu lado<br>Até o final</p>
                </div>
            </div>
        </div>
    `;
    // Esconde o loader após um pequeno intervalo
    setTimeout(hideLoader, 200);
}

function mostrarHome() {
    showLoader();
    // Limpa o container e mostra apenas o logo inicial
    cardContainer.innerHTML = '<img id="logo-inicial" src="https://upload.wikimedia.org/wikipedia/commons/f/f1/Escudo_do_Sport_Club_Internacional.svg" alt="Logo do Internacional">';
    // Esconde o loader após um pequeno intervalo
    setTimeout(hideLoader, 200);
}

async function mostrarTodosIdolos() {
    showLoader();
    // Se os dados ainda não foram carregados, busca do JSON.
    if (dados.length === 0) {
        let resposta = await fetch("data.json");
        dados = await resposta.json();
    }
    renderizarCards(dados);
}
function renderizarCards(dados) {
    cardContainer.innerHTML = ""; // Limpa os cards existentes antes de renderizar novos

    // Adiciona uma classe para forçar a animação de fade-in
    cardContainer.style.opacity = 0;
    cardContainer.style.animation = 'none';
    setTimeout(() => cardContainer.style.animation = '', 10);
    for (let dado of dados) {
        let article = document.createElement("article");
        article.classList.add("card");

        // Cria a lista de títulos apenas se o campo existir e não estiver vazio
        let titulosHtml = '';
        if (dado.titulos && dado.titulos.length > 0) {
            titulosHtml = `
                <div class="card-titles">
                    <h4>Principais Títulos</h4>
                    <ul>${dado.titulos.map(t => `<li>${t}</li>`).join('')}</ul>
                </div>`;
        }

        article.innerHTML = `
        <h2>${dado.nome}</h2>
        <p><strong>Anos em que o atleta esteve no clube:</strong> ${dado.ano.inicio} - ${dado.ano.fim}</p>
        <p>${dado.descricao}</p>
        ${titulosHtml}
        <a href="${dado.link}" target="_blank">saiba mais</a>
        `
        cardContainer.appendChild(article);
    }
    // Esconde o loader após um pequeno intervalo
    setTimeout(hideLoader, 200);
}

// A página agora começa com o logo, que está diretamente no HTML.
// O conteúdo inicial (logo) já está no HTML, e o loader será escondido pelo `window.onload`.