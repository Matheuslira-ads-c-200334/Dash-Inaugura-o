/* componentes.js — funções que DESENHAM cada parte da tela a partir de uma lista de lojas. */

// ----- Aba "Visão geral": os 4 cards de indicadores -----
function renderKpis(lojas) {
  const contar = (status) => lojas.filter((l) => l.status === status).length; // conta lojas de um status
  const cards = [
    { titulo: "TOTAL DE LOJAS", valor: lojas.length, cor: "#660099", filtro: "" },
    { titulo: "INICIAR", valor: contar("INICIAR"), cor: STATUS_CORES["INICIAR"], filtro: "INICIAR" },
    { titulo: "EM ANDAMENTO", valor: contar("EM ANDAMENTO"), cor: STATUS_CORES["EM ANDAMENTO"], filtro: "EM ANDAMENTO" },
    { titulo: "FINALIZADAS", valor: contar("FINALIZADO"), cor: STATUS_CORES["FINALIZADO"], filtro: "FINALIZADO" }
  ];
  $("kpis").innerHTML = cards.map((c) => `
    <div class="card kpi" style="--cor:${c.cor}" data-filtro="${c.filtro}">
      <small>${c.titulo}</small>
      <div class="numero">${c.valor}</div>
    </div>`).join("");
  // Clicar no card abre a aba Lojas já filtrada por aquele status
  $("kpis").querySelectorAll(".kpi").forEach((el) => {
    el.onclick = () => { $("filtro-status").value = el.dataset.filtro; abrirAba("lojas"); };
  });
}

// ----- Aba "Visão geral": próximas 5 inaugurações pendentes -----
function renderProximas(lojas) {
  const proximas = lojas
    .filter((l) => l.status !== "FINALIZADO" && l.data) // só as que não terminaram e têm data
    .sort((a, b) => a.data - b.data)                   // da mais próxima para a mais distante
    .slice(0, 5);                                      // pega as 5 primeiras
  $("proximas").innerHTML = proximas.map((l) => `
    <li><span><b>${l.nome}</b> · ${l.uf}</span><span>${formatarData(l.data)}</span></li>`).join("")
    || "<li>Nenhuma inauguração pendente.</li>";
}

// ----- Aba "Lojas": tabela com status editável -----
function renderTabela(lojas) {
  $("tabela-lojas").innerHTML = lojas.map((l) => `
    <tr>
      <td><b>${l.nome}</b></td>
      <td>${l.municipio ? l.municipio + "/" : ""}${l.uf}</td>
      <td>${l.projeto}</td>
      <td>${formatarData(l.data)}</td>
      <td>${l.chamado || "—"}</td>
      <td>
        <select data-indice="${LOJAS.indexOf(l)}" style="background:${STATUS_CORES[l.status]};color:#fff;font-weight:700;border:0">
          ${Object.keys(STATUS_CORES).map((s) => `<option ${s === l.status ? "selected" : ""}>${s}</option>`).join("")}
        </select>
      </td>
      <td>${l.responsavel || "—"}</td>
    </tr>`).join("");
  $("contador").textContent = `${lojas.length} de ${LOJAS.length} lojas`;
  // Ao mudar o status na tabela, salva na loja e redesenha tudo
  $("tabela-lojas").querySelectorAll("select").forEach((sel) => {
    sel.onchange = () => { LOJAS[sel.dataset.indice].status = sel.value; renderizarTudo(); };
  });
}

// ----- Aba "Equipamentos": quantidade total de cada item, com barra proporcional -----
function renderEquipamentos(lojas) {
  const projeto = $("filtro-projeto").value;                       // "" = todos
  const alvo = projeto === "" ? lojas : [LOJAS[projeto]];          // lojas consideradas no cálculo
  const itens = EQUIPAMENTOS.map((e) => ({                        // soma a quantidade de cada loja
    nome: e.nome,
    total: alvo.reduce((soma, l) => soma + (l.equipamentos[e.chave] || 0), 0)
  }));
  const maior = Math.max(1, ...itens.map((i) => i.total));         // maior quantidade = barra cheia
  const totalGeral = itens.reduce((soma, i) => soma + i.total, 0); // soma de todos os itens
  $("equipamentos").innerHTML = itens.map((i) => `
    <div class="equip__item">
      <b>${i.nome}</b>
      <span>${i.total}</span> <small>un.</small>
      <div class="barra"><i style="width:${(i.total / maior) * 100}%"></i></div>
    </div>`).join("");
  $("total-equip").textContent = `Total de equipamentos: ${totalGeral} un.`;
}

// ----- Gráficos: função genérica que desenha colunas -----
// grupos = [{ rotulo, colunas: [{ valor, cor, dica }] }]
function desenharColunas(elemento, grupos) {
  const maximo = Math.max(1, ...grupos.flatMap((g) => g.colunas.map((c) => c.valor))); // maior valor = 100% da altura
  elemento.innerHTML = grupos.map((g) => `
    <div class="grupo">
      <div class="colunas">
        ${g.colunas.map((c) => `
          <div class="coluna" data-dica="${c.dica}" style="height:${(c.valor / maximo) * 100}%;background:${c.cor}">
            <span>${c.valor}</span>
          </div>`).join("")}
      </div>
      <em>${g.rotulo}</em>
    </div>`).join("");
  elemento.querySelectorAll(".coluna").forEach((el) => ativarTooltip(el, el.dataset.dica)); // tooltips
}

// ----- Aba "Gráficos": inaugurações por mês (previstas x finalizadas) -----
function renderGraficoMensal(lojas) {
  const meses = [...new Set(LOJAS.map((l) => chaveMes(l.data)))].filter(Boolean).sort(); // meses existentes (ignora lojas sem data)
  desenharColunas($("grafico-mensal"), meses.map((m) => {
    const doMes = lojas.filter((l) => chaveMes(l.data) === m);            // lojas do mês
    const feitas = doMes.filter((l) => l.status === "FINALIZADO").length; // finalizadas do mês
    return {
      rotulo: rotuloMes(m),
      colunas: [
        { valor: doMes.length, cor: "#b9a2d6", dica: `Previstas em ${rotuloMes(m)}: ${doMes.length}` },
        { valor: feitas, cor: "#660099", dica: `Finalizadas em ${rotuloMes(m)}: ${feitas}` }
      ]
    };
  }));
}

// ----- Aba "Gráficos": quantidade por status -----
function renderGraficoStatus(lojas) {
  desenharColunas($("grafico-status"), Object.keys(STATUS_CORES).map((s) => {
    const qtd = lojas.filter((l) => l.status === s).length;
    return { rotulo: s, colunas: [{ valor: qtd, cor: STATUS_CORES[s], dica: `${s}: ${qtd}` }] };
  }));
}
