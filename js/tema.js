/* tema.js — alternância entre modo claro e escuro.
 * O tema fica no atributo data-theme do <html> ("light" ou "dark") e o CSS troca as cores a partir dele.
 * A escolha é salva no navegador (localStorage) e lembrada na próxima visita. */

const CHAVE_TEMA = "lojadash-tema";                       // nome sob o qual a escolha é salva

// Devolve o tema em uso: "light" ou "dark"
const temaAtual = () => document.documentElement.getAttribute("data-theme") || "light";

// Atualiza o texto do botão conforme o tema em uso
function atualizarBotaoTema() {
  const escuro = temaAtual() === "dark";
  $("btn-tema").textContent = escuro ? "☀️ Modo claro" : "🌙 Modo escuro"; // mostra a opção para onde vai trocar
  $("btn-tema").setAttribute("aria-label", escuro ? "Ativar modo claro" : "Ativar modo escuro");
}

// Troca o tema, salva a escolha e atualiza o botão
function alternarTema() {
  const novo = temaAtual() === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", novo);  // o CSS reage a esta mudança
  try { localStorage.setItem(CHAVE_TEMA, novo); } catch (e) {} // ignora se o navegador bloquear o armazenamento
  atualizarBotaoTema();
}

$("btn-tema").onclick = alternarTema;   // clique no botão
atualizarBotaoTema();                   // ajusta o texto inicial
