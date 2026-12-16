/* app.js — ponto de entrada: monta os filtros, controla as abas e chama os componentes. */

const TITULOS = { visao: "Visão geral", lojas: "Lojas", equipamentos: "Equipamentos", graficos: "Gráficos" };

// Lê os filtros da tela e devolve só as lojas que combinam com eles
function filtrarLojas() {
  const busca = $("filtro-busca").value.toLowerCase();
  const status = $("filtro-status").value;
  const uf = $("filtro-uf").value;
  const resp = $("filtro-resp").value;
  const tipo = $("filtro-tipo").value;
  const mes = $("filtro-mes").value;
  return LOJAS.filter((l) =>
    (!status || l.status === status) &&                 // se o filtro está vazio, aceita todas
    (!uf || l.uf === uf) &&
    (!resp || l.responsavel === resp) &&
    (!tipo || l.projeto === tipo) &&
    (!mes || chaveMes(l.data) === mes) &&
    (!busca || `${l.nome} ${l.municipio} ${l.chamado}`.toLowerCase().includes(busca))
  );
}

// Redesenha todas as áreas com as lojas filtradas
function renderizarTudo() {
  const lojas = filtrarLojas();
  renderKpis(lojas);
  renderProximas(lojas);
  renderTabela(lojas);
  renderEquipamentos(lojas);
  renderGraficoMensal(lojas);
  renderGraficoStatus(lojas);
}

// Mostra uma aba e esconde as outras.
// Exceção: a "Visão geral" mostra TODAS as seções empilhadas, com barra de rolagem única.
function abrirAba(nome) {
  const geral = nome === "visao";                      // true quando é a Visão geral
  document.body.classList.toggle("geral", geral);      // o CSS usa essa classe para ajustar alturas
  document.querySelectorAll(".aba").forEach((a) => a.classList.toggle("ativa", geral || a.id === `aba-${nome}`));
  document.querySelectorAll(".menu__item").forEach((b) => b.classList.toggle("ativo", b.dataset.aba === nome));
  $("titulo-aba").textContent = TITULOS[nome];
  renderizarTudo();
}

// Preenche as listas dos filtros (só uma vez, na abertura)
function iniciarFiltros() {
  Object.keys(STATUS_CORES).forEach((s) => $("filtro-status").add(new Option(s)));
  [...new Set(LOJAS.map((l) => l.uf))].sort().forEach((u) => $("filtro-uf").add(new Option(u)));
  [...new Set(LOJAS.map((l) => l.responsavel))].filter(Boolean).sort().forEach((r) => $("filtro-resp").add(new Option(r))); // responsáveis cadastrados em data.js
  [...new Set(LOJAS.map((l) => l.projeto))].filter(Boolean).sort().forEach((t) => $("filtro-tipo").add(new Option(t)));   // tipos de projeto
  LOJAS.forEach((l, i) => $("filtro-projeto").add(new Option(l.nome, i)));
  [...new Set(LOJAS.map((l) => chaveMes(l.data)))].filter(Boolean).sort()
    .forEach((m) => $("filtro-mes").add(new Option(rotuloMes(m), m)));
}

// Liga os eventos (cliques e mudanças) às ações
function iniciarEventos() {
  document.querySelectorAll(".menu__item").forEach((b) => { b.onclick = () => abrirAba(b.dataset.aba); });
  ["filtro-busca", "filtro-status", "filtro-uf", "filtro-resp", "filtro-tipo", "filtro-mes", "filtro-projeto"]
    .forEach((id) => { $(id).oninput = renderizarTudo; });
  $("btn-limpar").onclick = () => {
    ["filtro-busca", "filtro-status", "filtro-uf", "filtro-resp", "filtro-tipo", "filtro-mes", "filtro-projeto"].forEach((id) => { $(id).value = ""; });
    renderizarTudo();
  };
}

// Início do programa
iniciarFiltros();
iniciarEventos();
renderizarTudo();
