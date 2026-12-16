/* config.js — valores fixos do sistema. Edite aqui para ajustar regras sem mexer na lógica. */

// Cor de cada status (usada em cards, tabela e gráficos)
const STATUS_CORES = {
  "INICIAR": "#0b7be0",        // azul
  "EM ANDAMENTO": "#e6007e",   // magenta
  "FINALIZADO": "#660099"      // roxo Vivo
};

// Nomes curtos dos meses, usados nos rótulos dos gráficos
const MESES_ABREV = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

// Lista de equipamentos exibidos no dashboard.
//   chave = nome do campo dentro de "equipamentos" em js/data.js
//   nome  = texto que aparece na tela
// As quantidades de cada loja ficam em js/data.js.
const EQUIPAMENTOS = [
  { chave: "notebook", nome: "Notebook" },
  { chave: "protetorTela", nome: "Protetor de tela" },
  { chave: "mouse", nome: "Mouse Bluetooth" },
  { chave: "kitTablet", nome: "Kit tablet" },
  { chave: "leitorCodigoBarras", nome: "Leitor de código de barras" },
  { chave: "mp15", nome: "MP15" },
  { chave: "p200", nome: "P200" },
  { chave: "gss", nome: "GSS" },
  { chave: "bematech", nome: "Bematech" },
  { chave: "nuc", nome: "NUC" },
  { chave: "telaGss", nome: "Tela GSS" }
];
