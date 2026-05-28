const COR_AZUL_ESCURO = "#0B1F3A";
const COR_TEXTO_SUAVE = "#6B7280";

const LISTA_ODS = [
  { numero: 1, nome: "Erradicação da Pobreza" },
  { numero: 2, nome: "Fome Zero e Agricultura" },
  { numero: 3, nome: "Saúde e Bem-Estar" },
  { numero: 4, nome: "Educação de Qualidade" },
  { numero: 5, nome: "Igualdade de Gênero" },
  { numero: 6, nome: "Água Potável e Saneamento" },
  { numero: 7, nome: "Energia Limpa e Acessível" },
  { numero: 8, nome: "Trabalho Decente" },
  { numero: 9, nome: "Indústria e Inovação" },
  { numero: 10, nome: "Redução das Desigualdades" },
  { numero: 11, nome: "Cidades Sustentáveis" },
  { numero: 12, nome: "Consumo Responsável" },
  { numero: 13, nome: "Ação Climática" },
  { numero: 14, nome: "Vida na Água" },
  { numero: 15, nome: "Vida Terrestre" },
  { numero: 16, nome: "Paz e Justiça" },
  { numero: 17, nome: "Parcerias" },
];

const ROTULOS_ODS = LISTA_ODS.map((o) => `ODS ${o.numero}`);

const CIDADES = {
  americana: {
    nome: "Americana",
    regiao: "Região Metropolitana de Campinas",
    pontuacao: 57.79,
    ranking: "~400ª / 5.570",
    pontuacoes: [
      55, 48, 60, 58, 52, 78, 95, 55, 12, 54, 60, 65, 84, 88, 15, 62, 22,
    ],
    destaques: [
      "ODS 7 — Energia: cobertura quase universal (95 pts)",
      "ODS 14 — Alta cobertura de coleta e tratamento de esgoto (88 pts)",
      "ODS 13 — Emissões per capita controladas e Plano Diretor ambiental (84 pts)",
    ],
    fragilidades: [
      "ODS 9 — Inovação: baixa P&D; indústria tradicional pouco tecnológica (12 pts)",
      "ODS 15 — Pouca cobertura vegetal e ausência de corredores ecológicos (15 pts)",
      "ODS 17 — Sem governança municipal dos ODS institucionalizada (22 pts)",
    ],
  },
  stabarbara: {
    nome: "Santa Bárbara d'Oeste",
    regiao: "Região Metropolitana de Campinas",
    pontuacao: 55.58,
    ranking: "880ª / 5.570",
    pontuacoes: [
      52, 46, 64, 68, 50, 85, 90, 54, 12, 55, 58, 62, 85, 70, 27, 66, 28,
    ],
    destaques: [
      "ODS 6 — Trata 100% do esgoto gerado; 16ª posição nacional em saneamento (85 pts)",
      "ODS 7 — Energia acessível e limpa com 89,73 pts (Muito Alto)",
      "ODS 4 — 4ª posição estadual em educação no Ranking CLP 2025 (68 pts)",
    ],
    fragilidades: [
      "ODS 9 — Investimento público em infraestrutura muito baixo (12 pts)",
      "ODS 15 — Poucos hectares de área florestal por habitante (27 pts)",
      "ODS 17 — Arrecadação alta, mas sem planejamento alinhado à Agenda 2030 (28 pts)",
    ],
  },
  sumare: {
    nome: "Sumaré",
    regiao: "Região Metropolitana de Campinas",
    pontuacao: 51.01,
    ranking: "2.390ª / 5.570",
    pontuacoes: [
      48, 44, 64, 55, 48, 74, 91, 52, 14, 50, 58, 100, 66, 12, 20, 58, 35,
    ],
    destaques: [
      "ODS 12 — Pontuação máxima (100 pts); gestão exemplar de resíduos sólidos",
      "ODS 7 — Cobertura de energia elétrica praticamente universal (91 pts)",
      "ODS 6 — Investimentos consistentes em saneamento básico (74 pts)",
    ],
    fragilidades: [
      "ODS 14 — Baixa taxa de tratamento de esgoto antes do lançamento nos rios (12 pts)",
      "ODS 15 — Ausência de unidades de conservação e déficit de áreas verdes (20 pts)",
      "ODS 9 — Investimento público em infraestrutura urbana muito baixo (14 pts)",
    ],
  },
  piracicaba: {
    nome: "Piracicaba",
    regiao: "Região de Piracicaba",
    pontuacao: 50.09,
    ranking: "762ª / 5.570",
    pontuacoes: [
      50, 34, 66, 63, 52, 83, 94, 55, 20, 32, 60, 58, 86, 100, 30, 60, 35,
    ],
    destaques: [
      "ODS 14 — Pontuação máxima (100 pts); tratamento exemplar de esgoto nos rios",
      "ODS 7 — Energia acessível e limpa com 94,29 pts (Muito Alto)",
      "ODS 13 — Ação climática robusta com 86,17 pts (Muito Alto)",
    ],
    fragilidades: [
      "ODS 2 — Indicadores de desnutrição infantil e PRONAF muito baixos (34 pts)",
      "ODS 10 — Maior desigualdade social do grupo; coeficiente de Gini crítico (32 pts)",
      "ODS 9 — Déficit em inovação industrial e P&D (20 pts)",
    ],
  },
  novaodessa: {
    nome: "Nova Odessa",
    regiao: "Região Metropolitana de Campinas",
    pontuacao: 57.79,
    ranking: "442ª / 5.570",
    pontuacoes: [
      55, 50, 65, 63, 54, 84, 95, 56, 8, 61, 64, 62, 88, 70, 33, 64, 37,
    ],
    destaques: [
      "ODS 7 — Melhor pontuação em energia do grupo (95,32 pts — Muito Alto)",
      "ODS 10 — Redução de desigualdades com 61 pts; destaque para cidade de pequeno porte",
      "ODS 11 — Cidades e comunidades sustentáveis com 64 pts (Alto)",
    ],
    fragilidades: [
      "ODS 9 — Pontuação mais baixa do grupo: apenas 8 pts (Muito Baixo)",
      "ODS 15 — Déficit de áreas verdes e unidades de conservação (33 pts)",
      "ODS 17 — Parcerias institucionais ainda incipientes (37 pts)",
    ],
  },
};

const DADOS_RANKING = [
  {
    posicao: 1,
    nome: "Nova Odessa",
    pontuacao: 57.79,
    rankingNacional: "442ª",
  },
  { posicao: 1, nome: "Americana", pontuacao: 57.79, rankingNacional: "~400ª" },
  {
    posicao: 3,
    nome: "Santa Bárbara d'Oeste",
    pontuacao: 55.58,
    rankingNacional: "880ª",
  },
  { posicao: 4, nome: "Sumaré", pontuacao: 51.01, rankingNacional: "2.390ª" },
  { posicao: 5, nome: "Piracicaba", pontuacao: 50.09, rankingNacional: "762ª" },
];

const graficoCidadeInstancias = {};

function corPorPontuacao(valor) {
  if (valor >= 60) return "#10B981";
  if (valor >= 40) return "#F59E0B";
  return "#EF4444";
}

function classePorPontuacao(valor) {
  if (valor >= 60) return "alto";
  if (valor >= 40) return "medio";
  return "baixo";
}

function irParaPagina(id, botao) {
  document
    .querySelectorAll(".pagina")
    .forEach((p) => p.classList.remove("ativa"));
  document
    .querySelectorAll(".nav-btn")
    .forEach((b) => b.classList.remove("ativo"));
  document.getElementById("pagina-" + id).classList.add("ativa");
  if (botao) botao.classList.add("ativo");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function mostrarCidade(id, botao) {
  document
    .querySelectorAll(".aba-cidade")
    .forEach((b) => b.classList.remove("ativa"));
  document
    .querySelectorAll(".painel-cidade")
    .forEach((p) => p.classList.remove("ativo"));
  botao.classList.add("ativa");
  document.getElementById("painel-" + id).classList.add("ativo");
  if (!graficoCidadeInstancias[id]) {
    setTimeout(() => renderizarGraficoCidade(id), 50);
  }
}

window.irParaPagina = irParaPagina;
window.mostrarCidade = mostrarCidade;

function montarPainelCidade(id) {
  const cidade = CIDADES[id];
  const painel = document.getElementById("painel-" + id);
  const ordenado = cidade.pontuacoes.map((v, i) => ({ v, i }));
  const top3 = [...ordenado].sort((a, b) => b.v - a.v).slice(0, 3);
  const piores3 = [...ordenado].sort((a, b) => a.v - b.v).slice(0, 3);

  painel.innerHTML = `
    <div class="cidade-cabecalho">
      <div>
        <div class="cidade-nome">${cidade.nome}</div>
        <div class="cidade-meta">${cidade.regiao} · IDSC-BR 2024</div>
      </div>
      <div class="pontuacao-badge">
        <div class="pontuacao-numero">${cidade.pontuacao}</div>
        <div class="pontuacao-rotulo">Pontuação geral / 100</div>
        <div class="pontuacao-ranking">${cidade.ranking}</div>
      </div>
    </div>

    <div class="grade-mini-cards">
      ${top3
        .map(
          (x) => `
        <div class="mini-card">
          <div class="mini-valor alto">${x.v}</div>
          <div class="mini-rotulo">ODS ${x.i + 1}<br>${LISTA_ODS[x.i].nome}</div>
        </div>
      `,
        )
        .join("")}
      ${piores3
        .map(
          (x) => `
        <div class="mini-card">
          <div class="mini-valor baixo">${x.v}</div>
          <div class="mini-rotulo">ODS ${x.i + 1}<br>${LISTA_ODS[x.i].nome}</div>
        </div>
      `,
        )
        .join("")}
    </div>

    <div class="grafico-envoltorio">
      <div class="grafico-titulo">Desempenho por ODS (0 a 100 pontos)</div>
      <div class="legenda">
        <span class="legenda-item">
          <span class="legenda-ponto" style="background: #10B981"></span>Alto (60+)
        </span>
        <span class="legenda-item">
          <span class="legenda-ponto" style="background: #F59E0B"></span>Médio (40–59)
        </span>
        <span class="legenda-item">
          <span class="legenda-ponto" style="background: #EF4444"></span>Muito Baixo (&lt;40)
        </span>
      </div>
      <div style="position: relative; height: 260px">
        <canvas id="grafico-${id}"
          role="img"
          aria-label="Gráfico de barras com desempenho por ODS de ${cidade.nome}">
        </canvas>
      </div>
    </div>

    <div class="grade-pontos">
      <div class="pontos-box positivo">
        <h4>Pontos Fortes</h4>
        <ul class="lista-pontos">
          ${cidade.destaques.map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </div>
      <div class="pontos-box negativo">
        <h4>Oportunidades de Melhoria</h4>
        <ul class="lista-pontos">
          ${cidade.fragilidades.map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </div>
    </div>
  `;
}

function renderizarGraficoCidade(id) {
  if (graficoCidadeInstancias[id]) return;

  const cidade = CIDADES[id];
  const canvas = document.getElementById("grafico-" + id);
  if (!canvas) return;

  graficoCidadeInstancias[id] = new Chart(canvas, {
    type: "bar",
    data: {
      labels: ROTULOS_ODS,
      datasets: [
        {
          label: "Pontuação",
          data: cidade.pontuacoes,
          backgroundColor: cidade.pontuacoes.map((v) =>
            v >= 60
              ? "rgba(16,185,129,.8)"
              : v >= 40
                ? "rgba(245,158,11,.8)"
                : "rgba(239,68,68,.8)",
          ),
          borderRadius: 5,
          borderSkipped: false,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: { callbacks: { label: (ctx) => `${ctx.raw} pontos` } },
      },
      scales: {
        y: {
          min: 0,
          max: 100,
          grid: { color: "rgba(0,0,0,.05)" },
          ticks: {
            font: { size: 11, family: "'Inter', sans-serif" },
            color: COR_TEXTO_SUAVE,
          },
        },
        x: {
          grid: { display: false },
          ticks: {
            font: { size: 10, family: "'Inter', sans-serif" },
            color: COR_TEXTO_SUAVE,
          },
        },
      },
    },
  });
}

function iniciarGraficoBarrasComparativo() {
  const canvas = document.getElementById("graficoBarrasComparativo");
  if (!canvas) return;

  new Chart(canvas, {
    type: "bar",
    data: {
      labels: [
        "Nova Odessa",
        "Americana",
        "Sta. Bárbara d'O.",
        "Sumaré",
        "Piracicaba",
      ],
      datasets: [
        {
          label: "Pontuação",
          data: [57.79, 57.79, 55.58, 51.01, 50.09],
          backgroundColor: [
            "#10B981",
            "#10B981",
            "#3B82F6",
            "#F59E0B",
            "#F59E0B",
          ],
          borderRadius: 6,
          borderSkipped: false,
        },
        {
          label: "Média Nacional (49,9)",
          data: [49.9, 49.9, 49.9, 49.9, 49.9],
          type: "line",
          borderColor: "#EF4444",
          borderDash: [5, 4],
          borderWidth: 2,
          pointRadius: 0,
          fill: false,
          tension: 0,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: (ctx) =>
              ctx.dataset.label === "Pontuação"
                ? `${ctx.raw} pts`
                : `Média nacional: ${ctx.raw} pts`,
          },
        },
      },
      scales: {
        y: {
          min: 42,
          max: 62,
          grid: { color: "rgba(0,0,0,.05)" },
          ticks: {
            font: { size: 11 },
            color: COR_TEXTO_SUAVE,
            callback: (v) => v + " pts",
          },
        },
        x: {
          grid: { display: false },
          ticks: { font: { size: 11 }, color: COR_TEXTO_SUAVE },
        },
      },
    },
  });
}

function iniciarGraficoRadarComparativo() {
  const canvas = document.getElementById("graficoRadarComparativo");
  if (!canvas) return;

  new Chart(canvas, {
    type: "radar",
    data: {
      labels: [
        "ODS 6\nSaneamento",
        "ODS 7\nEnergia",
        "ODS 9\nInovação",
        "ODS 13\nClima",
        "ODS 14\nVida na Água",
        "ODS 15\nVida Terrestre",
      ],
      datasets: [
        {
          label: "Americana",
          data: [78, 95, 12, 84, 88, 15],
          borderColor: "#10B981",
          backgroundColor: "rgba(16,185,129,.06)",
          pointBackgroundColor: "#10B981",
          borderDash: [],
          borderWidth: 2,
          pointRadius: 4,
        },
        {
          label: "Sta. Bárbara",
          data: [85, 90, 12, 85, 70, 27],
          borderColor: "#3B82F6",
          backgroundColor: "rgba(59,130,246,.06)",
          pointBackgroundColor: "#3B82F6",
          borderDash: [5, 3],
          borderWidth: 2,
          pointRadius: 4,
        },
        {
          label: "Sumaré",
          data: [74, 91, 14, 66, 12, 20],
          borderColor: "#F59E0B",
          backgroundColor: "rgba(245,158,11,.06)",
          pointBackgroundColor: "#F59E0B",
          borderDash: [2, 2],
          borderWidth: 2,
          pointRadius: 4,
        },
        {
          label: "Piracicaba",
          data: [83, 94, 20, 86, 100, 30],
          borderColor: "#8B5CF6",
          backgroundColor: "rgba(139,92,246,.06)",
          pointBackgroundColor: "#8B5CF6",
          borderDash: [6, 3],
          borderWidth: 2,
          pointRadius: 4,
        },
        {
          label: "Nova Odessa",
          data: [84, 95, 8, 88, 70, 33],
          borderColor: "#EF4444",
          backgroundColor: "rgba(239,68,68,.06)",
          pointBackgroundColor: "#EF4444",
          borderDash: [3, 2],
          borderWidth: 2,
          pointRadius: 4,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        r: {
          min: 0,
          max: 100,
          grid: { color: "rgba(0,0,0,.07)" },
          ticks: { display: false, stepSize: 20 },
          pointLabels: {
            font: { size: 11, family: "'Inter', sans-serif" },
            color: COR_TEXTO_SUAVE,
          },
        },
      },
    },
  });
}

function montarTabelaRanking() {
  const corpo = document.getElementById("corpoRanking");
  if (!corpo) return;

  DADOS_RANKING.forEach((linha) => {
    const porcentagem = Math.round(((linha.pontuacao - 42) / (62 - 42)) * 100);
    corpo.innerHTML += `
      <tr>
        <td class="ranking-posicao">${linha.posicao}°</td>
        <td class="ranking-cidade">${linha.nome}</td>
        <td>
          <span class="ranking-pontuacao-valor" style="color: ${corPorPontuacao(linha.pontuacao)}">
            ${linha.pontuacao}
          </span>
          <span class="barra-fundo">
            <span class="barra-preenchimento" style="width: ${porcentagem}%"></span>
          </span>
        </td>
        <td><span class="nivel-etiqueta-tabela">Médio</span></td>
        <td class="ranking-posicao-nacional">${linha.rankingNacional} / 5.570</td>
      </tr>
    `;
  });
}

function montarGradeOds() {
  const grade = document.getElementById("gradeOds");
  if (!grade) return;

  LISTA_ODS.forEach((ods) => {
    const cartao = document.createElement("div");
    cartao.className = "ods-card";
    cartao.innerHTML = `
      <div class="ods-numero">${ods.numero}</div>
      <div class="ods-nome">${ods.nome}</div>
    `;
    grade.appendChild(cartao);
  });
}

function inicializar() {
  montarGradeOds();
  Object.keys(CIDADES).forEach((id) => montarPainelCidade(id));
  renderizarGraficoCidade("americana");
  iniciarGraficoBarrasComparativo();
  iniciarGraficoRadarComparativo();
  montarTabelaRanking();
}

document.addEventListener("DOMContentLoaded", inicializar);
