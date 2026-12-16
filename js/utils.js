/* utils.js — funções pequenas e reutilizáveis. */

// Atalho para document.getElementById
const $ = (id) => document.getElementById(id);

// Data no formato brasileiro: 10/12/2026
const formatarData = (data) => (data ? data.toLocaleDateString("pt-BR") : "—"); // "—" se a loja não tem data

// Transforma uma data em "2026-12" (serve para agrupar por mês)
const chaveMes = (data) => (data ? `${data.getFullYear()}-${String(data.getMonth() + 1).padStart(2, "0")}` : ""); // "" se não há data

// Transforma "2026-12" em "dez/26" para exibir nos gráficos
function rotuloMes(chave) {
  const [ano, mes] = chave.split("-");                 // separa ano e mês
  return `${MESES_ABREV[Number(mes) - 1]}/${ano.slice(2)}`;
}

// Mostra um balão com texto quando o mouse passa sobre o elemento
function ativarTooltip(elemento, texto) {
  const balao = $("tooltip");
  elemento.onmousemove = (e) => {                      // acompanha o mouse
    balao.style.display = "block";
    balao.textContent = texto;
    balao.style.left = e.clientX + 12 + "px";
    balao.style.top = e.clientY - 28 + "px";
  };
  elemento.onmouseleave = () => { balao.style.display = "none"; }; // esconde ao sair
}
