/* data.js — DADOS DAS LOJAS (origem: planilha GESTÃO_DE_PROJETOS.xlsx, aba "Int").
 *
 * COMO EDITAR (tudo é feito neste arquivo, uma loja por bloco { ... }):
 *   - Cada linha de um bloco é um campo da loja. Altere só o valor entre aspas ou o número.
 *   - Textos ficam entre aspas ("assim"). Números ficam sem aspas (12).
 *   - Termine cada campo com vírgula e cada bloco com "},".
 *   - Campos aceitos:
 *       nome         Nome da loja
 *       municipio    Município (a planilha não tinha esta informação: preencha à mão)
 *       uf           Sigla do estado (SP, RJ, MG…)
 *       projeto      Tipo do projeto: "REFORMA", "INTERNALIZAÇÃO" ou "FACELIFT"
 *       status       "INICIAR", "EM ANDAMENTO" ou "FINALIZADO" (escrever exatamente assim)
 *       data         Data final/inauguração no formato "DD/MM/AAAA" (use "" se ainda não houver)
 *       chamado      Número do chamado (RITM)
 *       responsavel  Responsável pela execução (preencher à mão)
 *       equipamentos Quantidade de cada equipamento usado na loja (0 = nenhum)
 *
 * PARA ADICIONAR UMA LOJA: copie o modelo abaixo, cole no fim da lista (antes do "];") e preencha.
 *
 *   {
 *     nome: "LOJA EXEMPLO SP",             // Nome da loja
 *     municipio: "São Paulo",              // Município
 *     uf: "SP",                            // UF
 *     projeto: "REFORMA",                  // Tipo do projeto
 *     status: "INICIAR",                   // Status atual
 *     data: "15/12/2026",                  // Data final (DD/MM/AAAA)
 *     chamado: "RITM0000000",              // Nº do chamado
 *     responsavel: "Nome do responsável",  // Responsável
 *     equipamentos: { notebook: 0, protetorTela: 0, mouse: 0, bluetooth: 0, kitTablet: 0,
 *                     leitorCodigoBarras: 0, mp15: 0, p200: 0, gss: 0, bematech: 0, nuc: 0, telaGss: 0 }
 *   },
 *
 * Para REMOVER uma loja: apague o bloco inteiro, de "{" até "},".
 */
const LOJAS = [
  {
    nome: "LOJA SHOPPING ARICANDUVA SP",        // Nome da loja
    municipio: "",                              // Município (preencher manualmente)
    uf: "SP",                                   // UF
    projeto: "REFORMA",                         // Tipo: REFORMA / INTERNALIZAÇÃO / FACELIFT
    status: "FINALIZADO",                       // INICIAR / EM ANDAMENTO / FINALIZADO
    data: "06/05/2026",                         // Data final (DD/MM/AAAA)
    chamado: "RITM0814489",                                // Nº do chamado (RITM)
    responsavel: "ALINE N",                            // Responsável pela execução (preencher manualmente)
    equipamentos: {
      notebook: 12,               // Notebook
      protetorTela: 11,           // Protetor de tela
      mouse: 12,                  // Mouse
      kitTablet: 12,              // Kit tablet
      leitorCodigoBarras: 11,     // Leitor de código de barras
      mp15: 10,                   // MP15
      p200: 10,                   // P200
      gss: 1,                     // GSS
      bematech: 2,                // Bematech
      nuc: 1,                     // NUC
      telaGss: 1,                 // Tela GSS
    }
  },
  {
    nome: "TELMIX fase 2: SHOPPING PLAZA MACAE RJ",// Nome da loja
    municipio: "",                              // Município (preencher manualmente)
    uf: "RJ",                                   // UF
    projeto: "INTERNALIZAÇÃO",                  // Tipo: REFORMA / INTERNALIZAÇÃO / FACELIFT
    status: "FINALIZADO",                       // INICIAR / EM ANDAMENTO / FINALIZADO
    data: "24/04/2026",                         // Data final (DD/MM/AAAA)
    chamado: "",                                // Nº do chamado (RITM)
    responsavel: "",                            // Responsável pela execução (preencher manualmente)
    equipamentos: {
      notebook: 0,                // Notebook
      protetorTela: 0,            // Protetor de tela
      mouse: 0,                   // Mouse
      kitTablet: 0,               // Kit tablet
      leitorCodigoBarras: 0,      // Leitor de código de barras
      mp15: 0,                    // MP15
      p200: 0,                    // P200
      gss: 0,                     // GSS
      bematech: 0,                // Bematech
      nuc: 0,                     // NUC
      telaGss: 0,                 // Tela GSS
    }
  },
  {
    nome: "FUTURA _MG: Viçosa tier mínimo",     // Nome da loja
    municipio: "",                              // Município (preencher manualmente)
    uf: "MG",                                   // UF
    projeto: "INTERNALIZAÇÃO",                  // Tipo: REFORMA / INTERNALIZAÇÃO / FACELIFT
    status: "FINALIZADO",                       // INICIAR / EM ANDAMENTO / FINALIZADO
    data: "24/04/2026",                         // Data final (DD/MM/AAAA)
    chamado: "",                                // Nº do chamado (RITM)
    responsavel: "",                            // Responsável pela execução (preencher manualmente)
    equipamentos: {
      notebook: 9,                // Notebook
      protetorTela: 8,            // Protetor de tela
      mouse: 9,                   // Mouse
      kitTablet: 9,               // Kit tablet
      leitorCodigoBarras: 8,      // Leitor de código de barras
      mp15: 7,                    // MP15
      p200: 7,                    // P200
      gss: 1,                     // GSS
      bematech: 2,                // Bematech
      nuc: 1,                     // NUC
      telaGss: 1,                 // Tela GSS
    }
  },
  {
    nome: "Celular Station: Leblon RJ 1a fase", // Nome da loja
    municipio: "",                              // Município (preencher manualmente)
    uf: "RJ",                                   // UF
    projeto: "INTERNALIZAÇÃO",                  // Tipo: REFORMA / INTERNALIZAÇÃO / FACELIFT
    status: "FINALIZADO",                       // INICIAR / EM ANDAMENTO / FINALIZADO
    data: "06/03/2026",                         // Data final (DD/MM/AAAA)
    chamado: "",                                // Nº do chamado (RITM)
    responsavel: "",                            // Responsável pela execução (preencher manualmente)
    equipamentos: {
      notebook: 6,                // Notebook
      protetorTela: 5,            // Protetor de tela
      mouse: 6,                   // Mouse
      kitTablet: 6,               // Kit tablet
      leitorCodigoBarras: 5,      // Leitor de código de barras
      mp15: 4,                    // MP15
      p200: 4,                    // P200
      gss: 1,                     // GSS
      bematech: 2,                // Bematech
      nuc: 1,                     // NUC
      telaGss: 1,                 // Tela GSS
    }
  },
  {
    nome: "FUTURA _MG: Shopping Big",           // Nome da loja
    municipio: "",                              // Município (preencher manualmente)
    uf: "MG",                                   // UF
    projeto: "INTERNALIZAÇÃO",                  // Tipo: REFORMA / INTERNALIZAÇÃO / FACELIFT
    status: "FINALIZADO",                       // INICIAR / EM ANDAMENTO / FINALIZADO
    data: "29/04/2026",                         // Data final (DD/MM/AAAA)
    chamado: "RITM0784063",                                // Nº do chamado (RITM)
    responsavel: "",                            // Responsável pela execução (preencher manualmente)
    equipamentos: {
      notebook: 8,                // Notebook
      protetorTela: 7,            // Protetor de tela
      mouse: 8,                   // Mouse
      kitTablet: 8,               // Kit tablet
      leitorCodigoBarras: 7,      // Leitor de código de barras
      mp15: 6,                    // MP15
      p200: 6,                    // P200
      gss: 1,                     // GSS
      bematech: 2,                // Bematech
      nuc: 1,                     // NUC
      telaGss: 1,                 // Tela GSS
    }
  },
  {
    nome: "TELMIX fase 2: JACAREPAGUÁ",         // Nome da loja
    municipio: "",                              // Município (preencher manualmente)
    uf: "RJ",                                   // UF
    projeto: "INTERNALIZAÇÃO",                  // Tipo: REFORMA / INTERNALIZAÇÃO / FACELIFT
    status: "FINALIZADO",                       // INICIAR / EM ANDAMENTO / FINALIZADO
    data: "25/02/2026",                         // Data final (DD/MM/AAAA)
    chamado: "",                                // Nº do chamado (RITM)
    responsavel: "",                            // Responsável pela execução (preencher manualmente)
    equipamentos: {
      notebook: 0,                // Notebook
      protetorTela: 0,            // Protetor de tela
      mouse: 0,                   // Mouse
      kitTablet: 0,               // Kit tablet
      leitorCodigoBarras: 0,      // Leitor de código de barras
      mp15: 0,                    // MP15
      p200: 0,                    // P200
      gss: 0,                     // GSS
      bematech: 0,                // Bematech
      nuc: 0,                     // NUC
      telaGss: 0,                 // Tela GSS
    }
  },
  {
    nome: "FUTURA _MG: Partage Shopping Betim", // Nome da loja
    municipio: "",                              // Município (preencher manualmente)
    uf: "MG",                                   // UF
    projeto: "INTERNALIZAÇÃO",                  // Tipo: REFORMA / INTERNALIZAÇÃO / FACELIFT
    status: "FINALIZADO",                       // INICIAR / EM ANDAMENTO / FINALIZADO
    data: "12/06/2026",                         // Data final (DD/MM/AAAA)
    chamado: "RITM0786054",                                // Nº do chamado (RITM)
    responsavel: "",                            // Responsável pela execução (preencher manualmente)
    equipamentos: {
      notebook: 8,                // Notebook
      protetorTela: 7,            // Protetor de tela
      mouse: 8,                   // Mouse
      kitTablet: 8,               // Kit tablet
      leitorCodigoBarras: 7,      // Leitor de código de barras
      mp15: 6,                    // MP15
      p200: 6,                    // P200
      gss: 1,                     // GSS
      bematech: 2,                // Bematech
      nuc: 1,                     // NUC
      telaGss: 1,                 // Tela GSS
    }
  },
  {
    nome: "TELMIX fase 2: ITABORAI RJ",         // Nome da loja
    municipio: "",                              // Município (preencher manualmente)
    uf: "RJ",                                   // UF
    projeto: "INTERNALIZAÇÃO",                  // Tipo: REFORMA / INTERNALIZAÇÃO / FACELIFT
    status: "FINALIZADO",                       // INICIAR / EM ANDAMENTO / FINALIZADO
    data: "30/04/2026",                         // Data final (DD/MM/AAAA)
    chamado: "",                                // Nº do chamado (RITM)
    responsavel: "",                            // Responsável pela execução (preencher manualmente)
    equipamentos: {
      notebook: 0,                // Notebook
      protetorTela: 0,            // Protetor de tela
      mouse: 0,                   // Mouse
      kitTablet: 0,               // Kit tablet
      leitorCodigoBarras: 0,      // Leitor de código de barras
      mp15: 0,                    // MP15
      p200: 0,                    // P200
      gss: 0,                     // GSS
      bematech: 0,                // Bematech
      nuc: 0,                     // NUC
      telaGss: 0,                 // Tela GSS
    }
  },
  {
    nome: "FUTURA _MG: Divinópolis MG - Centro I",// Nome da loja
    municipio: "",                              // Município (preencher manualmente)
    uf: "MG",                                   // UF
    projeto: "INTERNALIZAÇÃO",                  // Tipo: REFORMA / INTERNALIZAÇÃO / FACELIFT
    status: "FINALIZADO",                       // INICIAR / EM ANDAMENTO / FINALIZADO
    data: "10/06/2026",                         // Data final (DD/MM/AAAA)
    chamado: "RITM0786160",                                // Nº do chamado (RITM)
    responsavel: "",                            // Responsável pela execução (preencher manualmente)
    equipamentos: {
      notebook: 7,                // Notebook
      protetorTela: 6,            // Protetor de tela
      mouse: 7,                   // Mouse
      kitTablet: 7,               // Kit tablet
      leitorCodigoBarras: 6,      // Leitor de código de barras
      mp15: 5,                    // MP15
      p200: 5,                    // P200
      gss: 1,                     // GSS
      bematech: 2,                // Bematech
      nuc: 1,                     // NUC
      telaGss: 1,                 // Tela GSS
    }
  },
  {
    nome: "TELMIX fase 2: ARRAIAL DO CABO RJ",  // Nome da loja
    municipio: "",                              // Município (preencher manualmente)
    uf: "RJ",                                   // UF
    projeto: "INTERNALIZAÇÃO",                  // Tipo: REFORMA / INTERNALIZAÇÃO / FACELIFT
    status: "FINALIZADO",                       // INICIAR / EM ANDAMENTO / FINALIZADO
    data: "16/10/2026",                         // Data final (DD/MM/AAAA)
    chamado: "",                                // Nº do chamado (RITM)
    responsavel: "",                            // Responsável pela execução (preencher manualmente)
    equipamentos: {
      notebook: 0,                // Notebook
      protetorTela: 0,            // Protetor de tela
      mouse: 0,                   // Mouse
      kitTablet: 0,               // Kit tablet
      leitorCodigoBarras: 0,      // Leitor de código de barras
      mp15: 0,                    // MP15
      p200: 0,                    // P200
      gss: 0,                     // GSS
      bematech: 0,                // Bematech
      nuc: 0,                     // NUC
      telaGss: 0,                 // Tela GSS
    }
  },
  {
    nome: "FUTURA _MG: Pará de Minas",          // Nome da loja
    municipio: "",                              // Município (preencher manualmente)
    uf: "MG",                                   // UF
    projeto: "INTERNALIZAÇÃO",                  // Tipo: REFORMA / INTERNALIZAÇÃO / FACELIFT
    status: "FINALIZADO",                       // INICIAR / EM ANDAMENTO / FINALIZADO
    data: "29/05/2026",                         // Data final (DD/MM/AAAA)
    chamado: "RITM0786181",                                // Nº do chamado (RITM)
    responsavel: "",                            // Responsável pela execução (preencher manualmente)
    equipamentos: {
      notebook: 12,               // Notebook
      protetorTela: 11,           // Protetor de tela
      mouse: 12,                  // Mouse
      kitTablet: 12,              // Kit tablet
      leitorCodigoBarras: 11,     // Leitor de código de barras
      mp15: 10,                   // MP15
      p200: 10,                   // P200
      gss: 1,                     // GSS
      bematech: 2,                // Bematech
      nuc: 1,                     // NUC
      telaGss: 1,                 // Tela GSS
    }
  },
  {
    nome: "TELMIX fase 2: SHOPPING GRANDE RIO RJ",// Nome da loja
    municipio: "",                              // Município (preencher manualmente)
    uf: "RJ",                                   // UF
    projeto: "INTERNALIZAÇÃO",                  // Tipo: REFORMA / INTERNALIZAÇÃO / FACELIFT
    status: "FINALIZADO",                       // INICIAR / EM ANDAMENTO / FINALIZADO
    data: "26/06/2026",                                   // Data final (DD/MM/AAAA)
    chamado: "",                                // Nº do chamado (RITM)
    responsavel: "",                            // Responsável pela execução (preencher manualmente)
    equipamentos: {
      notebook: 0,                // Notebook
      protetorTela: 0,            // Protetor de tela
      mouse: 0,                   // Mouse
      kitTablet: 0,               // Kit tablet
      leitorCodigoBarras: 0,      // Leitor de código de barras
      mp15: 0,                    // MP15
      p200: 0,                    // P200
      gss: 0,                     // GSS
      bematech: 0,                // Bematech
      nuc: 0,                     // NUC
      telaGss: 0,                 // Tela GSS
    }
  },
  {
    nome: "FUTURA _MG: Shopping Contagem",      // Nome da loja
    municipio: "",                              // Município (preencher manualmente)
    uf: "MG",                                   // UF
    projeto: "INTERNALIZAÇÃO",                  // Tipo: REFORMA / INTERNALIZAÇÃO / FACELIFT
    status: "FINALIZADO",                       // INICIAR / EM ANDAMENTO / FINALIZADO
    data: "02/06/2026",                         // Data final (DD/MM/AAAA)
    chamado: "RITM0786206",                                // Nº do chamado (RITM)
    responsavel: "",                            // Responsável pela execução (preencher manualmente)
    equipamentos: {
      notebook: 9,                // Notebook
      protetorTela: 8,            // Protetor de tela
      mouse: 9,                   // Mouse
      kitTablet: 9,               // Kit tablet
      leitorCodigoBarras: 8,      // Leitor de código de barras
      mp15: 7,                    // MP15
      p200: 7,                    // P200
      gss: 1,                     // GSS
      bematech: 2,                // Bematech
      nuc: 1,                     // NUC
      telaGss: 1,                 // Tela GSS
    }
  },
  {
    nome: "FUTURA _MG: Via Shopping Barreiro",  // Nome da loja
    municipio: "",                              // Município (preencher manualmente)
    uf: "MG",                                   // UF
    projeto: "INTERNALIZAÇÃO",                  // Tipo: REFORMA / INTERNALIZAÇÃO / FACELIFT
    status: "FINALIZADO",                       // INICIAR / EM ANDAMENTO / FINALIZADO
    data: "08/06/2026",                         // Data final (DD/MM/AAAA)
    chamado: "RITM0786244",                                // Nº do chamado (RITM)
    responsavel: "",                            // Responsável pela execução (preencher manualmente)
    equipamentos: {
      notebook: 9,                // Notebook
      protetorTela: 8,            // Protetor de tela
      mouse: 9,                   // Mouse
      kitTablet: 9,               // Kit tablet
      leitorCodigoBarras: 8,      // Leitor de código de barras
      mp15: 7,                    // MP15
      p200: 7,                    // P200
      gss: 1,                     // GSS
      bematech: 2,                // Bematech
      nuc: 1,                     // NUC
      telaGss: 1,                 // Tela GSS
    }
  },
  {
    nome: "TELMIX fase 2: Partage São Gonçalo R",// Nome da loja
    municipio: "",                              // Município (preencher manualmente)
    uf: "RJ",                                   // UF
    projeto: "INTERNALIZAÇÃO",                  // Tipo: REFORMA / INTERNALIZAÇÃO / FACELIFT
    status: "FINALIZADO",                       // INICIAR / EM ANDAMENTO / FINALIZADO
    data: "18/08/2026",                         // Data final (DD/MM/AAAA)
    chamado: "",                                // Nº do chamado (RITM)
    responsavel: "",                            // Responsável pela execução (preencher manualmente)
    equipamentos: {
      notebook: 0,                // Notebook
      protetorTela: 0,            // Protetor de tela
      mouse: 0,                   // Mouse
      kitTablet: 0,               // Kit tablet
      leitorCodigoBarras: 0,      // Leitor de código de barras
      mp15: 0,                    // MP15
      p200: 0,                    // P200
      gss: 0,                     // GSS
      bematech: 0,                // Bematech
      nuc: 0,                     // NUC
      telaGss: 0,                 // Tela GSS
    }
  },
  {
    nome: "FUTURA _MG: Viçosa tier completo",   // Nome da loja
    municipio: "",                              // Município (preencher manualmente)
    uf: "MG",                                   // UF
    projeto: "INTERNALIZAÇÃO",                  // Tipo: REFORMA / INTERNALIZAÇÃO / FACELIFT
    status: "FINALIZADO",                       // INICIAR / EM ANDAMENTO / FINALIZADO
    data: "24/04/2026",                         // Data final (DD/MM/AAAA)
    chamado: "RITM0784035",                                // Nº do chamado (RITM)
    responsavel: "",                            // Responsável pela execução (preencher manualmente)
    equipamentos: {
      notebook: 9,                // Notebook
      protetorTela: 8,            // Protetor de tela
      mouse: 9,                   // Mouse
      kitTablet: 9,               // Kit tablet
      leitorCodigoBarras: 8,      // Leitor de código de barras
      mp15: 7,                    // MP15
      p200: 7,                    // P200
      gss: 1,                     // GSS
      bematech: 2,                // Bematech
      nuc: 1,                     // NUC
      telaGss: 1,                 // Tela GSS
    }
  },

  {
    nome: "LOJA ILHEUS BA",                     // Nome da loja
    municipio: "",                              // Município (preencher manualmente)
    uf: "BA",                                   // UF
    projeto: "REFORMA",                         // Tipo: REFORMA / INTERNALIZAÇÃO / FACELIFT
    status: "FINALIZADO",                       // INICIAR / EM ANDAMENTO / FINALIZADO
    data: "13/03/2026",                         // Data final (DD/MM/AAAA)
    chamado: "RITM0786259",                                // Nº do chamado (RITM)
    responsavel: "ALINE G.",                            // Responsável pela execução (preencher manualmente)
    equipamentos: {
      notebook: 9,                // Notebook
      protetorTela: 8,            // Protetor de tela
      mouse: 9,                   // Mouse
      kitTablet: 9,               // Kit tablet
      leitorCodigoBarras: 7,      // Leitor de código de barras
      mp15: 6,                    // MP15
      p200: 6,                    // P200
      gss: 2,                     // GSS
      bematech: 2,                // Bematech
      nuc: 1,                     // NUC
      telaGss: 1,                 // Tela GSS
    }
  },
  {
    nome: "LOJA DOM PEDRO SP",                  // Nome da loja
    municipio: "",                              // Município (preencher manualmente)
    uf: "SP",                                   // UF
    projeto: "FACELIFT",                        // Tipo: REFORMA / INTERNALIZAÇÃO / FACELIFT
    status: "FINALIZADO",                       // INICIAR / EM ANDAMENTO / FINALIZADO
    data: "30/04/2026",                         // Data final (DD/MM/AAAA)
    chamado: "",                                // Nº do chamado (RITM)
    responsavel: "",                            // Responsável pela execução (preencher manualmente)
    equipamentos: {
      notebook: 0,                // Notebook
      protetorTela: 0,            // Protetor de tela
      mouse: 0,                   // Mouse
      kitTablet: 0,               // Kit tablet
      leitorCodigoBarras: 0,      // Leitor de código de barras
      mp15: 0,                    // MP15
      p200: 0,                    // P200
      gss: 0,                     // GSS
      bematech: 0,                // Bematech
      nuc: 0,                     // NUC
      telaGss: 0,                 // Tela GSS
    }
  },
  {
    nome: "LEBLON 2 FASE",                      // Nome da loja
    municipio: "",                              // Município (preencher manualmente)
    uf: "RJ",                                   // UF
    projeto: "INTERNALIZAÇÃO",                  // Tipo: REFORMA / INTERNALIZAÇÃO / FACELIFT
    status: "FINALIZADO",                       // INICIAR / EM ANDAMENTO / FINALIZADO
    data: "07/07/2026",                         // Data final (DD/MM/AAAA)
    chamado: "",                                // Nº do chamado (RITM)
    responsavel: "TAISA",                            // Responsável pela execução (preencher manualmente)
    equipamentos: {
      notebook: 0,                // Notebook
      protetorTela: 0,            // Protetor de tela
      mouse: 0,                   // Mouse
      kitTablet: 0,               // Kit tablet
      leitorCodigoBarras: 0,      // Leitor de código de barras
      mp15: 0,                    // MP15
      p200: 0,                    // P200
      gss: 0,                     // GSS
      bematech: 0,                // Bematech
      nuc: 0,                     // NUC
      telaGss: 0,                 // Tela GSS
    }
  },
  {
    nome: "LOJA SHOPPING CIDADE JARDIM SP",     // Nome da loja
    municipio: "",                              // Município (preencher manualmente)
    uf: "SP",                                   // UF
    projeto: "REFORMA",                         // Tipo: REFORMA / INTERNALIZAÇÃO / FACELIFT
    status: "FINALIZADO",                       // INICIAR / EM ANDAMENTO / FINALIZADO
    data: "30/07/2026",                         // Data final (DD/MM/AAAA)
    chamado: "RITM0887296",                                // Nº do chamado (RITM)
    responsavel: "ALINE N",                            // Responsável pela execução (preencher manualmente)
    equipamentos: {
      notebook: 8,                // Notebook
      protetorTela: 7,            // Protetor de tela
      mouse: 8,                   // Mouse
      kitTablet: 9,               // Kit tablet
      leitorCodigoBarras: 6,      // Leitor de código de barras
      mp15: 7,                    // MP15
      p200: 5,                    // P200
      gss: 1,                     // GSS
      bematech: 2,                // Bematech
      nuc: 1,                     // NUC
      telaGss: 1,                 // Tela GSS
    }
  },
  {
    nome: "LOJA CATALAO GO",                    // Nome da loja
    municipio: "",                              // Município (preencher manualmente)
    uf: "GO",                                   // UF
    projeto: "REFORMA",                         // Tipo: REFORMA / INTERNALIZAÇÃO / FACELIFT
    status: "FINALIZADO",                       // INICIAR / EM ANDAMENTO / FINALIZADO
    data: "02/07/2026",                         // Data final (DD/MM/AAAA)
    chamado: "NDC RITM0892812 / ECO RITM0892815",                                // Nº do chamado (RITM)
    responsavel: "AURINO",                            // Responsável pela execução (preencher manualmente)
    equipamentos: {
      notebook: 10,               // Notebook
      protetorTela: 9,            // Protetor de tela
      mouse: 10,                  // Mouse
      kitTablet: 11,              // Kit tablet
      leitorCodigoBarras: 8,      // Leitor de código de barras
      mp15: 9,                    // MP15
      p200: 7,                    // P200
      gss: 1,                     // GSS
      bematech: 2,                // Bematech
      nuc: 1,                     // NUC
      telaGss: 1,                 // Tela GSS
    }
  },
  {
    nome: "LOJA NORTH SHOPPING II CE",          // Nome da loja
    municipio: "",                              // Município (preencher manualmente)
    uf: "CE",                                   // UF
    projeto: "REFORMA",                         // Tipo: REFORMA / INTERNALIZAÇÃO / FACELIFT
    status: "FINALIZADO",                       // INICIAR / EM ANDAMENTO / FINALIZADO
    data: "09/07/2026",                         // Data final (DD/MM/AAAA)
    chamado: " NDC RITM0897690 / ECO RITM0897701",                                // Nº do chamado (RITM)
    responsavel: "SILVIA",                            // Responsável pela execução (preencher manualmente)
    equipamentos: {
      notebook: 11,               // Notebook
      protetorTela: 10,           // Protetor de tela
      mouse: 11,                  // Mouse
      kitTablet: 12,              // Kit tablet
      leitorCodigoBarras: 9,      // Leitor de código de barras
      mp15: 10,                   // MP15
      p200: 8,                    // P200
      gss: 1,                     // GSS
      bematech: 2,                // Bematech
      nuc: 1,                     // NUC
      telaGss: 1,                 // Tela GSS
    }
  },
  {
    nome: "LOJA SHOPPING ITAQUERA SP",          // Nome da loja
    municipio: "",                              // Município (preencher manualmente)
    uf: "SP",                                   // UF
    projeto: "REFORMA",                         // Tipo: REFORMA / INTERNALIZAÇÃO / FACELIFT
    status: "FINALIZADO",                       // INICIAR / EM ANDAMENTO / FINALIZADO
    data: "15/07/2026",                         // Data final (DD/MM/AAAA)
    chamado: "NDC RITM0906558 / ECO RITM0906417",                                // Nº do chamado (RITM)
    responsavel: "FRANCIELI",                            // Responsável pela execução (preencher manualmente)
    equipamentos: {
      notebook: 16,               // Notebook
      protetorTela: 15,           // Protetor de tela
      mouse: 15,                  // Mouse
      kitTablet: 17,              // Kit tablet
      leitorCodigoBarras: 14,     // Leitor de código de barras
      mp15: 15,                   // MP15
      p200: 13,                   // P200
      gss: 1,                     // GSS
      bematech: 2,                // Bematech
      nuc: 1,                     // NUC
      telaGss: 1,                 // Tela GSS
    }
  },
  {
    nome: "LOJA CAMPINAS SHOPPING SP",          // Nome da loja
    municipio: "",                              // Município (preencher manualmente)
    uf: "SP",                                   // UF
    projeto: "REFORMA",                         // Tipo: REFORMA / INTERNALIZAÇÃO / FACELIFT
    status: "FINALIZADO",                       // INICIAR / EM ANDAMENTO / FINALIZADO
    data: "07/08/2026",                         // Data final (DD/MM/AAAA)
    chamado: "ECO RITM0929124/ NDC RITM0929130",                                // Nº do chamado (RITM)
    responsavel: "LARISSA",                            // Responsável pela execução (preencher manualmente)
    equipamentos: {
      notebook: 3,                // Notebook
      protetorTela: 3,            // Protetor de tela
      mouse: 11,                  // Mouse
      kitTablet: 12,              // Kit tablet
      leitorCodigoBarras: 9,      // Leitor de código de barras
      mp15: 4,                    // MP15
      p200: 8,                    // P200
      gss: 1,                     // GSS
      bematech: 2,                // Bematech
      nuc: 1,                     // NUC
      telaGss: 1,                 // Tela GSS
    }
  },
  {
    nome: "LOJA SHOPPING RECIFE I PE",          // Nome da loja
    municipio: "",                              // Município (preencher manualmente)
    uf: "PE",                                   // UF
    projeto: "REFORMA",                         // Tipo: REFORMA / INTERNALIZAÇÃO / FACELIFT
    status: "FINALIZADO",                       // INICIAR / EM ANDAMENTO / FINALIZADO
    data: "14/10/2026",                         // Data final (DD/MM/AAAA)
    chamado: "ECO RITM0972996 / NDC RITM0973024",                                // Nº do chamado (RITM)
    responsavel: "ALINE G",                            // Responsável pela execução (preencher manualmente)
    equipamentos: {
      notebook: 12,               // Notebook
      protetorTela: 13,           // Protetor de tela
      mouse: 12,                  // Mouse
      kitTablet: 13,              // Kit tablet
      leitorCodigoBarras: 9,      // Leitor de código de barras
      mp15: 11,                   // MP15
      p200: 8,                    // P200
      gss: 1,                     // GSS
      bematech: 2,                // Bematech
      nuc: 1,                     // NUC
      telaGss: 1,                 // Tela GSS
    }
  },
  {
    nome: "LOJA SHOPPING MANAIRA PB",           // Nome da loja
    municipio: "",                              // Município (preencher manualmente)
    uf: "PB",                                   // UF
    projeto: "REFORMA",                         // Tipo: REFORMA / INTERNALIZAÇÃO / FACELIFT
    status: "FINALIZADO",                          // INICIAR / EM ANDAMENTO / FINALIZADO
    data: "26/11/2026",                         // Data final (DD/MM/AAAA)
    chamado: "ECO RITM0929531 / NDC  RITM0929545",                                // Nº do chamado (RITM)
    responsavel: "AURINO",                            // Responsável pela execução (preencher manualmente)
    equipamentos: {
      notebook: 4,                // Notebook
      protetorTela: 4,            // Protetor de tela
      mouse: 14,                   // Mouse
      kitTablet: 15,               // Kit tablet
      leitorCodigoBarras: 12,      // Leitor de código de barras
      mp15: 5,                    // MP15
      p200: 11,                    // P200
      gss: 1,                     // GSS
      bematech: 2,                // Bematech
      nuc: 1,                     // NUC
      telaGss: 1,                 // Tela GSS
    }
  },
  {
    nome: "LOJA VILLA ROMANA SHOPPING SC",      // Nome da loja
    municipio: "",                              // Município (preencher manualmente)
    uf: "SC",                                   // UF
    projeto: "REFORMA",                         // Tipo: REFORMA / INTERNALIZAÇÃO / FACELIFT
    status: "FINALIZADO",                       // INICIAR / EM ANDAMENTO / FINALIZADO
    data: "19/08/2026",                         // Data final (DD/MM/AAAA)
    chamado: "ECO RITM0929414 / NDC RITM0929433",                                // Nº do chamado (RITM)
    responsavel: "LARISSA",                            // Responsável pela execução (preencher manualmente)
    equipamentos: {
      notebook: 3,                // Notebook
      protetorTela: 3,            // Protetor de tela
      mouse: 9,                   // Mouse
      kitTablet: 10,              // Kit tablet
      leitorCodigoBarras: 7,      // Leitor de código de barras
      mp15: 8,                    // MP15
      p200: 6,                    // P200
      gss: 1,                     // GSS
      bematech: 2,                // Bematech
      nuc: 1,                     // NUC
      telaGss: 1,                 // Tela GSS
    }
  },
  {
    nome: "LOJA PENHA SP",                      // Nome da loja
    municipio: "",                              // Município (preencher manualmente)
    uf: "SP",                                   // UF
    projeto: "REFORMA",                         // Tipo: REFORMA / INTERNALIZAÇÃO / FACELIFT
    status: "FINALIZADO",                       // INICIAR / EM ANDAMENTO / FINALIZADO
    data: "30/09/2026",                         // Data final (DD/MM/AAAA)
    chamado: "ECO RITM0972926 / NDC RITM0972975",                                // Nº do chamado (RITM)
    responsavel: "FRANCIELI",                            // Responsável pela execução (preencher manualmente)
    equipamentos: {
      notebook: 12,               // Notebook
      protetorTela: 11,           // Protetor de tela
      mouse: 12,                  // Mouse
      kitTablet: 13,              // Kit tablet
      leitorCodigoBarras: 10,     // Leitor de código de barras
      mp15: 4,                    // MP15
      p200: 9,                    // P200
      gss: 1,                     // GSS
      bematech: 2,                // Bematech
      nuc: 1,                     // NUC
      telaGss: 1,                 // Tela GSS
    }
  },
  {
    nome: "LOJA SHOPPING VILLA LOBOS SP",       // Nome da loja
    municipio: "",                              // Município (preencher manualmente)
    uf: "SP",                                   // UF
    projeto: "REFORMA",                         // Tipo: REFORMA / INTERNALIZAÇÃO / FACELIFT
    status: "FINALIZADO",                          // INICIAR / EM ANDAMENTO / FINALIZADO
    data: "06/11/2026",                         // Data final (DD/MM/AAAA)
    chamado: "ECO RITM1000256/ NDC RITM1000268",                                // Nº do chamado (RITM)
    responsavel: "FRANCIELI",                            // Responsável pela execução (preencher manualmente)
    equipamentos: {
      notebook: 12,                // Notebook
      protetorTela: 12,            // Protetor de tela
      mouse: 11,                  // Mouse
      kitTablet: 13,              // Kit tablet
      leitorCodigoBarras: 9,      // Leitor de código de barras
      mp15: 2,                    // MP15
      p200: 8,                    // P200
      gss: 1,                     // GSS
      bematech: 2,                // Bematech
      nuc: 1,                     // NUC
      telaGss: 1,                 // Tela GSS
    }
  },

  {
    nome: "LOJA SEDE RR",                       // Nome da loja
    municipio: "",                              // Município (preencher manualmente)
    uf: "RR",                                   // UF
    projeto: "REFORMA",                         // Tipo: REFORMA / INTERNALIZAÇÃO / FACELIFT
    status: "INICIAR",                          // INICIAR / EM ANDAMENTO / FINALIZADO
    data: "21/12/2026",                         // Data final (DD/MM/AAAA)
    chamado: "ECO - RITM1040968 /NDC - RITM1040969",                                // Nº do chamado (RITM)
    responsavel: "AURINO",                            // Responsável pela execução (preencher manualmente)
    equipamentos: {
      notebook: 18,                // Notebook
      protetorTela: 17,            // Protetor de tela
      mouse: 18,                   // Mouse
      kitTablet: 20,               // Kit tablet
      leitorCodigoBarras: 16,      // Leitor de código de barras
      mp15: 7,                    // MP15
      p200: 15,                    // P200
      gss: 1,                     // GSS
      bematech: 2,                // Bematech
      nuc: 1,                     // NUC
      telaGss: 1,                 // Tela GSS
    }
  },
  {
    nome: "LOJA SHOPPING PLAZA SUL SP",         // Nome da loja
    municipio: "",                              // Município (preencher manualmente)
    uf: "SP",                                   // UF
    projeto: "REFORMA",                         // Tipo: REFORMA / INTERNALIZAÇÃO / FACELIFT
    status: "EM ANDAMENTO",                          // INICIAR / EM ANDAMENTO / FINALIZADO
    data: "17/12/2026",                         // Data final (DD/MM/AAAA)
    chamado: "ECO RITM1044265 / NDC RITM1044293",                                // Nº do chamado (RITM)
    responsavel: "TAISA",                            // Responsável pela execução (preencher manualmente)
    equipamentos: {
      notebook: 8,                // Notebook
      protetorTela: 8,            // Protetor de tela
      mouse: 17,                   // Mouse
      kitTablet: 18,               // Kit tablet
      leitorCodigoBarras: 15,      // Leitor de código de barras
      mp15: 16,                    // MP15
      p200: 14,                    // P200
      gss: 1,                     // GSS
      bematech: 2,                // Bematech
      nuc: 1,                     // NUC
      telaGss: 1,                 // Tela GSS
    }
  },
  
  {
    nome: "LOJA SHOPPING TERESINA PI",          // Nome da loja
    municipio: "",                              // Município (preencher manualmente)
    uf: "PI",                                   // UF
    projeto: "REFORMA",                         // Tipo: REFORMA / INTERNALIZAÇÃO / FACELIFT
    status: "FINALIZADO",                          // INICIAR / EM ANDAMENTO / FINALIZADO
    data: "18/11/2026",                         // Data final (DD/MM/AAAA)
    chamado: "ECO RITM1001352/ NDC RITM1001365",                                // Nº do chamado (RITM)
    responsavel: "ALINE G",                            // Responsável pela execução (preencher manualmente)
    equipamentos: {
      notebook: 1,                // Notebook
      protetorTela: 1,            // Protetor de tela
      mouse: 10,                   // Mouse
      kitTablet: 11,               // Kit tablet
      leitorCodigoBarras: 8,      // Leitor de código de barras
      mp15: 2,                    // MP15
      p200: 7,                    // P200
      gss: 1,                     // GSS
      bematech: 2,                // Bematech
      nuc: 1,                     // NUC
      telaGss: 1,                 // Tela GSS
    }
  },
  {
    nome: "LOJA SEDE RO",                       // Nome da loja
    municipio: "",                              // Município (preencher manualmente)
    uf: "RO",                                   // UF
    projeto: "REFORMA",                         // Tipo: REFORMA / INTERNALIZAÇÃO / FACELIFT
    status: "INICIAR",                          // INICIAR / EM ANDAMENTO / FINALIZADO
    data: "20/01/2027",                         // Data final (DD/MM/AAAA)
    chamado: "",                                // Nº do chamado (RITM)
    responsavel: "",                            // Responsável pela execução (preencher manualmente)
    equipamentos: {
      notebook: 0,                // Notebook
      protetorTela: 0,            // Protetor de tela
      mouse: 0,                   // Mouse
      bluetooth: 0,               // Bluetooth — sem coluna na planilha, preencher à mão
      kitTablet: 0,               // Kit tablet
      leitorCodigoBarras: 0,      // Leitor de código de barras
      mp15: 0,                    // MP15
      p200: 0,                    // P200
      gss: 0,                     // GSS
      bematech: 0,                // Bematech
      nuc: 0,                     // NUC
      telaGss: 0,                 // Tela GSS
    }
  },
  {
    nome: "LOJA CONJUNTO NACIONAL SP",          // Nome da loja
    municipio: "",                              // Município (preencher manualmente)
    uf: "SP",                                   // UF
    projeto: "REFORMA",                         // Tipo: REFORMA / INTERNALIZAÇÃO / FACELIFT
    status: "INICIAR",                          // INICIAR / EM ANDAMENTO / FINALIZADO
    data: "02/01/2027",                         // Data final (DD/MM/AAAA)
    chamado: "",                                // Nº do chamado (RITM)
    responsavel: "",                            // Responsável pela execução (preencher manualmente)
    equipamentos: {
      notebook: 0,                // Notebook
      protetorTela: 0,            // Protetor de tela
      mouse: 0,                   // Mouse
      bluetooth: 0,               // Bluetooth — sem coluna na planilha, preencher à mão
      kitTablet: 0,               // Kit tablet
      leitorCodigoBarras: 0,      // Leitor de código de barras
      mp15: 0,                    // MP15
      p200: 0,                    // P200
      gss: 0,                     // GSS
      bematech: 0,                // Bematech
      nuc: 0,                     // NUC
      telaGss: 0,                 // Tela GSS
    }
  },
  {
    nome: "LOJA IPANEMA RJ",                    // Nome da loja
    municipio: "",                              // Município (preencher manualmente)
    uf: "RJ",                                   // UF
    projeto: "REFORMA",                         // Tipo: REFORMA / INTERNALIZAÇÃO / FACELIFT
    status: "INICIAR",                          // INICIAR / EM ANDAMENTO / FINALIZADO
    data: "02/01/2027",                         // Data final (DD/MM/AAAA)
    chamado: "",                                // Nº do chamado (RITM)
    responsavel: "",                            // Responsável pela execução (preencher manualmente)
    equipamentos: {
      notebook: 0,                // Notebook
      protetorTela: 0,            // Protetor de tela
      mouse: 0,                   // Mouse
      kitTablet: 0,               // Kit tablet
      leitorCodigoBarras: 0,      // Leitor de código de barras
      mp15: 0,                    // MP15
      p200: 0,                    // P200
      gss: 0,                     // GSS
      bematech: 0,                // Bematech
      nuc: 0,                     // NUC
      telaGss: 0,                 // Tela GSS
    }
  },
  {
    nome: "LOJA JUIZ DE FORA MG",               // Nome da loja
    municipio: "",                              // Município (preencher manualmente)
    uf: "MG",                                   // UF
    projeto: "REFORMA",                         // Tipo: REFORMA / INTERNALIZAÇÃO / FACELIFT
    status: "FINALIZADO",                          // INICIAR / EM ANDAMENTO / FINALIZADO
    data: "06/11/2026",                         // Data final (DD/MM/AAAA)
    chamado: "ECO RITM1000288 / NDC RITM1000343",                                // Nº do chamado (RITM)
    responsavel: "TAISA",                            // Responsável pela execução (preencher manualmente)
    equipamentos: {
      notebook: 17,               // Notebook
      protetorTela: 17,           // Protetor de tela
      mouse: 17,                  // Mouse
      kitTablet: 18,              // Kit tablet
      leitorCodigoBarras: 15,     // Leitor de código de barras
      mp15: 16,                   // MP15
      p200: 14,                   // P200
      gss: 1,                     // GSS
      bematech: 2,                // Bematech
      nuc: 1,                     // NUC
      telaGss: 1,                 // Tela GSS
    }
  },

  {
    nome: "LOJA INTERNACIONAL GARULHOS SP",     // Nome da loja
    municipio: "",                              // Município (preencher manualmente)
    uf: "SP",                                   // UF
    projeto: "FACELIFT",                        // Tipo: REFORMA / INTERNALIZAÇÃO / FACELIFT
    status: "FINALIZADO",                       // INICIAR / EM ANDAMENTO / FINALIZADO
    data: "02/07/2026",                         // Data final (DD/MM/AAAA)
    chamado: "",                                // Nº do chamado (RITM)
    responsavel: "",                            // Responsável pela execução (preencher manualmente)
    equipamentos: {
      notebook: 0,                // Notebook
      protetorTela: 0,            // Protetor de tela
      mouse: 0,                   // Mouse
      kitTablet: 0,               // Kit tablet
      leitorCodigoBarras: 0,      // Leitor de código de barras
      mp15: 0,                    // MP15
      p200: 0,                    // P200
      gss: 0,                     // GSS
      bematech: 0,                // Bematech
      nuc: 0,                     // NUC
      telaGss: 0,                 // Tela GSS
    }
  },
  {
    nome: "LOJA SHOPPING METRO SANTA CRUZ",     // Nome da loja
    municipio: "",                              // Município (preencher manualmente)
    uf: "SP",                                   // UF
    projeto: "FACELIFT",                        // Tipo: REFORMA / INTERNALIZAÇÃO / FACELIFT
    status: "FINALIZADO",                       // INICIAR / EM ANDAMENTO / FINALIZADO
    data: "05/07/2026",                                   // Data final (DD/MM/AAAA)
    chamado: "RITM0861696",                     // Nº do chamado (RITM)
    responsavel: "",                            // Responsável pela execução (preencher manualmente)
    equipamentos: {
      notebook: 4,                // Notebook
      protetorTela: 4,            // Protetor de tela
      mouse: 4,                   // Mouse
      kitTablet: 4,               // Kit tablet
      leitorCodigoBarras: 4,      // Leitor de código de barras
      mp15: 4,                    // MP15
      p200: 4,                    // P200
      gss: 0,                     // GSS
      bematech: 0,                // Bematech
      nuc: 0,                     // NUC
      telaGss: 0,                 // Tela GSS
    }
  },
  {
    nome: "LOJA CARLOS GOMES RS",               // Nome da loja
    municipio: "",                              // Município (preencher manualmente)
    uf: "RS",                                   // UF
    projeto: "REFORMA",                         // Tipo: REFORMA / INTERNALIZAÇÃO / FACELIFT
    status: "FINALIZADO",                       // INICIAR / EM ANDAMENTO / FINALIZADO
    data: "14/08/2026",                         // Data final (DD/MM/AAAA)
    chamado: "ECO RITM0929315 / NDC RITM0929337",                                // Nº do chamado (RITM)
    responsavel: "CYNTHIA",                            // Responsável pela execução (preencher manualmente)
    equipamentos: {
      notebook: 6,                // Notebook
      protetorTela: 5,            // Protetor de tela
      mouse: 6,                   // Mouse
      kitTablet: 10,              // Kit tablet
      leitorCodigoBarras: 9,      // Leitor de código de barras
      mp15: 5,                    // MP15
      p200: 8,                    // P200
      gss: 1,                     // GSS
      bematech: 2,                // Bematech
      nuc: 1,                     // NUC
      telaGss: 1,                 // Tela GSS
    }
  },
  {
    nome: "LOJA SHOPPING PRAIA DA COSTA ES",    // Nome da loja
    municipio: "",                              // Município (preencher manualmente)
    uf: "ES",                                   // UF
    projeto: "REFORMA",                         // Tipo: REFORMA / INTERNALIZAÇÃO / FACELIFT
    status: "FINALIZADO",                          // INICIAR / EM ANDAMENTO / FINALIZADO
    data: "18/11/2026",                         // Data final (DD/MM/AAAA)
    chamado: "ECO RITM1001231/ NDC RITM1001259",                                // Nº do chamado (RITM)
    responsavel: "TAISA",                            // Responsável pela execução (preencher manualmente)
    equipamentos: {
      notebook: 0,                // Notebook
      protetorTela: 0,            // Protetor de tela
      mouse: 14,                   // Mouse
      kitTablet: 15,               // Kit tablet
      leitorCodigoBarras: 12,      // Leitor de código de barras
      mp15: 5,                    // MP15
      p200: 11,                    // P200
      gss: 1,                     // GSS
      bematech: 1,                // Bematech
      nuc: 1,                     // NUC
      telaGss: 1,                 // Tela GSS
    }
  },
  {
    nome: "LOJA NOVO SHOPPING RIBEIRÃO SP",     // Nome da loja
    municipio: "",                              // Município (preencher manualmente)
    uf: "SP",                                   // UF
    projeto: "REFORMA",                         // Tipo: REFORMA / INTERNALIZAÇÃO / FACELIFT
    status: "FINALIZADO",                          // INICIAR / EM ANDAMENTO / FINALIZADO
    data: "15/12/2026",                         // Data final (DD/MM/AAAA)
    chamado: "ECO RITM1044171 /NDC RITM1044218",                                // Nº do chamado (RITM)
    responsavel: "CYNTHIA",                            // Responsável pela execução (preencher manualmente)
    equipamentos: {
      notebook: 4,                // Notebook
      protetorTela: 4,            // Protetor de tela
      mouse: 15,                   // Mouse
      kitTablet: 16,               // Kit tablet
      leitorCodigoBarras: 13,      // Leitor de código de barras
      mp15: 7,                    // MP15
      p200: 12,                    // P200
      gss: 1,                     // GSS
      bematech: 2,                // Bematech
      nuc: 1,                     // NUC
      telaGss: 1,                 // Tela GSS
    }
  },
  {
    nome: "LOJA CAMPO LIMPO SP",                // Nome da loja
    municipio: "",                              // Município (preencher manualmente)
    uf: "SP",                                   // UF
    projeto: "REFORMA",                         // Tipo: REFORMA / INTERNALIZAÇÃO / FACELIFT
    status: "FINALIZADO",                          // INICIAR / EM ANDAMENTO / FINALIZADO
    data: "03/12/2026",                         // Data final (DD/MM/AAAA)
    chamado: "ECO RITM1040931 / NDC RITM1040933",                                // Nº do chamado (RITM)
    responsavel: "ALINE N",                            // Responsável pela execução (preencher manualmente)
    equipamentos: {
      notebook: 14,                // Notebook
      protetorTela: 13,            // Protetor de tela
      mouse: 14,                   // Mouse
      kitTablet: 18,               // Kit tablet
      leitorCodigoBarras: 13,      // Leitor de código de barras
      mp15: 7,                    // MP15
      p200: 12,                    // P200
      gss: 1,                     // GSS
      bematech: 2,                // Bematech
      nuc: 1,                     // NUC
      telaGss: 1,                 // Tela GSS
    }
  },
];

/* ---- NÃO PRECISA EDITAR DAQUI PARA BAIXO ----
 * Converte o texto "DD/MM/AAAA" de cada loja em data do JavaScript.
 * Se a data estiver vazia (""), a loja fica sem data (null). */
LOJAS.forEach((loja) => {
  if (!loja.data) { loja.data = null; return; }               // sem data informada
  const [dia, mes, ano] = loja.data.split("/").map(Number);   // separa dia, mês e ano
  loja.data = new Date(ano, mes - 1, dia);                    // mês no JavaScript começa em 0
});
