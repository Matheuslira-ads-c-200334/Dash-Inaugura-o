# Lojadash — Dashboard VIVO+ de Inaugurações

Dashboard de gestão operacional para acompanhar inaugurações de lojas, status, equipamentos e resultados mensais.
Feito com HTML, CSS e JavaScript puros: **não precisa instalar nada**. Basta abrir o `index.html` no navegador.

## Arquitetura

```
Lojadash/
├── index.html          # Estrutura da página (menu, abas, áreas vazias)
├── README.md           # Este guia
├── css/
│   └── styles.css      # Todo o visual (cores, layout, responsivo, modo escuro)
└── js/
    ├── config.js       # Constantes: cores dos status, equipamentos, meses
    ├── data.js         # Dados das lojas (exemplo) — troque pelos dados reais
    ├── tema.js         # Botão de modo claro/escuro (salva a escolha no navegador)
    ├── utils.js        # Funções auxiliares (datas, tooltip, atalho $)
    ├── componentes.js  # Funções que desenham cards, tabela, equipamentos e gráficos
    └── app.js          # Orquestra: filtros, abas, eventos e atualização da tela
```

**Fluxo:** `data.js` (dados) → `app.js` aplica os filtros → `componentes.js` desenha cada parte na tela.

## Abas

| Aba | O que mostra |
|---|---|
| Visão geral | Página única com rolagem: cards, próximas inaugurações, lojas, equipamentos e gráficos |
| Lojas | Tabela com filtros (busca, status, UF, responsável). O status pode ser alterado na linha |
| Equipamentos | Quantidade total de cada equipamento (com barra proporcional), por projeto ou geral |
| Gráficos | Colunas de inaugurações por mês e de lojas por status, ocupando a altura da tela |

O filtro **mês** (no topo) vale para todas as abas. Clicar em um card abre a aba Lojas filtrada por aquele status.

## Dados (onde editar tudo)

Todas as informações das lojas ficam em **`js/data.js`**, vindas da aba **Int** da planilha `GESTÃO_DE_PROJETOS.xlsx`.
O arquivo começa com um guia de edição e tem **um bloco por loja, um campo por linha, cada linha comentada**:

```js
{
  nome: "LOJA SHOPPING ARICANDUVA SP",   // Nome da loja
  municipio: "",                         // Município (preencher manualmente)
  uf: "SP",                              // UF
  projeto: "REFORMA",                    // REFORMA / INTERNALIZAÇÃO / FACELIFT
  status: "FINALIZADO",                  // INICIAR / EM ANDAMENTO / FINALIZADO
  data: "06/05/2026",                    // Data final (DD/MM/AAAA)
  chamado: "",                           // Nº do chamado (RITM)
  responsavel: "",                       // Responsável (preencher manualmente)
  equipamentos: { notebook: 12, protetorTela: 11, mouse: 12, bluetooth: 0, ... }
}
```

Adicionar loja = copiar um bloco; remover = apagar o bloco; a quantidade de lojas é o número de blocos.

| Quero... | Edite |
|---|---|
| Alterar dados de uma loja, status, data ou equipamentos | o bloco da loja em `js/data.js` |
| Preencher município e responsável | campos `municipio` e `responsavel` em `js/data.js` |
| Adicionar/remover equipamento do dashboard | lista `EQUIPAMENTOS` em `js/config.js` (+ o campo no `equipamentos` de cada loja) |
| Trocar cores | variáveis no início de `css/styles.css` e `STATUS_CORES` em `js/config.js` |
| Criar uma nova aba | botão em `<nav>` + `<section id="aba-xxx">` no `index.html` e nome em `TITULOS` no `app.js` |
| Adicionar coluna na tabela | `<th>` no `index.html` e `<td>` em `renderTabela` (`componentes.js`) |

### Como os equipamentos da planilha foram mapeados
| Dashboard | Coluna da planilha |
|---|---|
| Notebook, Protetor de tela, P200, MP15, Tela GSS | colunas de mesmo nome |
| Mouse | Mouse blu |
| Bluetooth | (sem coluna; ficou 0 para preencher à mão) |
| Kit tablet | KIT Tablet |
| Leitor de código de barras | Leitor de Codigo de Barra |
| GSS | Impressora GSS2 |
| Bematech | Impressora bema |
| NUC | Nuc GSS |
| Chamado | coluna RITM |

### Pontos de atenção
- A loja "FUTURA _MG: Viçosa tier completo" estava com a data `24/04/206` (erro de digitação); foi usado 24/04/2026.
- 13 lojas estão sem data na planilha e aparecem com "—". Elas não entram nos gráficos mensais nem no filtro de mês.
- A planilha só tem os status INICIAR e FINALIZADO. Para "EM ANDAMENTO", altere o `status` em `data.js`.
- As abas `AT` (logística) e `TAB` (lista de lojas com técnico e chamados) da planilha não foram usadas.

## Boas práticas adotadas

- Separação de responsabilidades: dados, configuração, lógica e visual em arquivos distintos.
- Nomes em português, claros e consistentes (`renderTabela`, `filtrarLojas`).
- Funções pequenas, cada uma com uma única tarefa.
- Cores centralizadas em variáveis CSS, o que facilita mudar o tema.
- Comentários explicando cada bloco e linha relevante.
- Responsivo (menu vira barra inferior no celular) e com modo escuro automático.

## Observações e próximos passos

- Os dados ficam só na memória: ao recarregar a página, voltam ao original.
- Para persistir, as opções são salvar em `localStorage`, ler um arquivo CSV/JSON ou consumir uma API/planilha.
- Os gráficos são feitos em HTML/CSS, sem bibliotecas. Se quiser mais recursos, dá para migrar para Chart.js.

## Modo claro e escuro

- O botão no topo da página alterna entre os modos e a escolha fica salva no navegador.
- Na primeira visita, o dashboard usa o tema do sistema do usuário.
- As cores de cada modo ficam em `css/styles.css`: bloco `:root` (claro) e `:root[data-theme="dark"]` (escuro).
- A lógica do botão está em `js/tema.js`.
