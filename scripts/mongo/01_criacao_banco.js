const NOME_BANCO = "assistencia_tecnica";
const NOME_COLECAO = "catalogo_pecas";
const banco = db.getSiblingDB(NOME_BANCO);

const esquema = {
  bsonType: "object",
  required: [
    "peca_id",
    "nome",
    "categoria_principal",
    "descricao",
    "tipo_componente",
    "especificacoes_tecnicas",
    "sintomas_associados",
    "falhas_comuns",
    "causas_possiveis",
    "testes_diagnosticos",
    "compatibilidade",
    "palavras_chave",
    "referencias_relacionais",
    "rastreabilidade"
  ],
  properties: {
    peca_id: {
      bsonType: "string",
      pattern: "^PEC-([0-9]{4}|TESTE-[0-9]{4})$"
    },
    nome: {
      bsonType: "string",
      minLength: 3
    },
    nomes_alternativos: {
      bsonType: "array",
      items: {
        bsonType: "string"
      }
    },
    categoria_principal: {
      bsonType: "object",
      required: ["categoria_id", "nome"],
      properties: {
        categoria_id: {
          bsonType: "string",
          enum: [
            "CAT-01",
            "CAT-02",
            "CAT-03",
            "CAT-04",
            "CAT-05",
            "CAT-06",
            "CAT-07",
            "CAT-08",
            "CAT-09"
          ]
        },
        nome: {
          bsonType: "string"
        }
      }
    },
    categorias_secundarias: {
      bsonType: "array",
      items: {
        bsonType: "object",
        required: ["categoria_id", "nome"],
        properties: {
          categoria_id: {
            bsonType: "string",
            enum: [
              "CAT-01",
              "CAT-02",
              "CAT-03",
              "CAT-04",
              "CAT-05",
              "CAT-06",
              "CAT-07",
              "CAT-08",
              "CAT-09"
            ]
          },
          nome: {
            bsonType: "string"
          }
        }
      }
    },
    descricao: {
      bsonType: "string",
      minLength: 10
    },
    tipo_componente: {
      bsonType: "string"
    },
    fabricante: {
      bsonType: ["string", "null"]
    },
    part_numbers: {
      bsonType: "array",
      items: {
        bsonType: "string"
      }
    },
    especificacoes_tecnicas: {
      bsonType: "object",
      required: ["tecnologia", "interfaces_conectores", "padroes_suportados", "atributos_especificos"],
      properties: {
        tecnologia: {
          bsonType: "string"
        },
        interfaces_conectores: {
          bsonType: "array",
          items: {
            bsonType: "string"
          }
        },
        padroes_suportados: {
          bsonType: "array",
          items: {
            bsonType: "string"
          }
        },
        tensao_nominal: {
          bsonType: ["string", "null"]
        },
        potencia: {
          bsonType: ["string", "null"]
        },
        dimensoes: {
          bsonType: ["string", "null"]
        },
        atributos_especificos: {
          bsonType: "object"
        }
      }
    },
    sintomas_associados: {
      bsonType: "array",
      items: {
        bsonType: "string"
      },
      minItems: 1,
      uniqueItems: true
    },
    falhas_comuns: {
      bsonType: "array",
      items: {
        bsonType: "string"
      },
      minItems: 1
    },
    causas_possiveis: {
      bsonType: "array",
      items: {
        bsonType: "string"
      },
      minItems: 1
    },
    diferenciacao_falhas: {
      bsonType: "array",
      items: {
        bsonType: "string"
      }
    },
    testes_diagnosticos: {
      bsonType: "array",
      items: {
        bsonType: "object",
        required: ["teste", "ferramentas", "nivel_exigido"],
        properties: {
          teste: {
            bsonType: "string"
          },
          ferramentas: {
            bsonType: "array",
            items: {
              bsonType: "string"
            }
          },
          nivel_exigido: {
            bsonType: "string",
            enum: ["usuario", "tecnico", "especializado"]
          }
        }
      },
      minItems: 1
    },
    manutencao: {
      bsonType: "object",
      properties: {
        cuidados_tecnicos: {
          bsonType: "array",
          items: {
            bsonType: "string"
          }
        },
        possiveis_solucoes: {
          bsonType: "array",
          items: {
            bsonType: "string"
          }
        },
        criterios_substituicao: {
          bsonType: "array",
          items: {
            bsonType: "string"
          }
        }
      }
    },
    compatibilidade: {
      bsonType: "object",
      required: [
        "tipos_equipamento",
        "fabricantes_compativeis",
        "modelos_compativeis",
        "restricoes",
        "status_verificacao"
      ],
      properties: {
        tipos_equipamento: {
          bsonType: "array",
          items: {
            bsonType: "string",
            enum: ["notebook", "desktop"]
          },
          minItems: 1
        },
        fabricantes_compativeis: {
          bsonType: "array",
          items: {
            bsonType: "string"
          }
        },
        modelos_compativeis: {
          bsonType: "array",
          items: {
            bsonType: "string"
          }
        },
        interfaces_padroes_requeridos: {
          bsonType: "array",
          items: {
            bsonType: "string"
          }
        },
        restricoes: {
          bsonType: "array",
          items: {
            bsonType: "string"
          }
        },
        observacoes: {
          bsonType: ["string", "null"]
        },
        status_verificacao: {
          bsonType: "string",
          enum: ["requer_verificacao_por_modelo", "verificada_para_modelos_listados"]
        }
      }
    },
    termos_sinonimos: {
      bsonType: "array",
      items: {
        bsonType: "string"
      }
    },
    componentes_relacionados: {
      bsonType: "array",
      items: {
        bsonType: "object",
        required: ["peca_id", "relacao"],
        properties: {
          peca_id: {
            bsonType: "string",
            pattern: "^PEC-[0-9]{4}$"
          },
          relacao: {
            bsonType: "string"
          }
        }
      }
    },
    palavras_chave: {
      bsonType: "array",
      items: {
        bsonType: "string"
      },
      minItems: 3,
      uniqueItems: true
    },
    referencias_relacionais: {
      bsonType: "object",
      required: ["correspondencia_tipo_peca", "ids_peca", "ids_orcamento"],
      properties: {
        correspondencia_tipo_peca: {
          bsonType: ["string", "null"]
        },
        ids_peca: {
          bsonType: "array",
          items: {
            bsonType: "number"
          }
        },
        ids_orcamento: {
          bsonType: "array",
          items: {
            bsonType: "number"
          }
        }
      }
    },
    integracao_projeto: {
      bsonType: "object",
      properties: {
        componente_afetado: {
          bsonType: "string"
        }
      }
    },
    rastreabilidade: {
      bsonType: "object",
      required: [
        "data_criacao",
        "data_atualizacao",
        "origem_informacoes",
        "classificacao_informacoes",
        "fontes_referencia",
        "nivel_confianca"
      ],
      properties: {
        data_criacao: {
          bsonType: "date"
        },
        data_atualizacao: {
          bsonType: "date"
        },
        origem_informacoes: {
          bsonType: "array",
          items: {
            bsonType: "string"
          },
          minItems: 1
        },
        classificacao_informacoes: {
          bsonType: "object",
          properties: {
            identificacao: {
              bsonType: "string",
              enum: ["verificada_nos_anexos", "fonte_externa", "inferencia_tecnica", "nao_verificada"]
            },
            especificacoes_tecnicas: {
              bsonType: "string",
              enum: ["verificada_nos_anexos", "fonte_externa", "inferencia_tecnica", "nao_verificada"]
            },
            sintomas_e_falhas: {
              bsonType: "string",
              enum: ["verificada_nos_anexos", "fonte_externa", "inferencia_tecnica", "nao_verificada"]
            },
            diagnostico_e_manutencao: {
              bsonType: "string",
              enum: ["verificada_nos_anexos", "fonte_externa", "inferencia_tecnica", "nao_verificada"]
            },
            compatibilidade: {
              bsonType: "string",
              enum: ["verificada_nos_anexos", "fonte_externa", "inferencia_tecnica", "nao_verificada"]
            },
            referencias_relacionais: {
              bsonType: "string",
              enum: ["verificada_nos_anexos", "fonte_externa", "inferencia_tecnica", "nao_verificada"]
            }
          }
        },
        fontes_referencia: {
          bsonType: "array",
          items: {
            bsonType: "object",
            required: ["id", "titulo"],
            properties: {
              id: {
                bsonType: "string"
              },
              titulo: {
                bsonType: "string"
              },
              url: {
                bsonType: ["string", "null"]
              }
            }
          }
        },
        nivel_confianca: {
          bsonType: "string",
          enum: ["alta", "media", "baixa"]
        },
        observacoes: {
          bsonType: ["string", "null"]
        }
      }
    }
  }
};

const opcoesValidacao = {
  validator: { $jsonSchema: esquema },
  validationLevel: "strict",
  validationAction: "error"
};

if (banco.getCollectionInfos({ name: NOME_COLECAO }).length === 0) {
  banco.createCollection(NOME_COLECAO, opcoesValidacao);
  print("Coleção criada: " + NOME_COLECAO);
} else {
  banco.runCommand(Object.assign({ collMod: NOME_COLECAO }, opcoesValidacao));
  print("Coleção já existia; validador atualizado: " + NOME_COLECAO);
}

const colecao = banco.getCollection(NOME_COLECAO);

colecao.createIndex({ peca_id: 1 }, { name: "ux_peca_id", unique: true });

colecao.createIndex({ "categoria_principal.categoria_id": 1 }, { name: "idx_categoria_principal" });

colecao.createIndex({ palavras_chave: 1 }, { name: "idx_palavras_chave" });
colecao.createIndex({ sintomas_associados: 1 }, { name: "idx_sintomas_associados" });

colecao.createIndex(
  { "compatibilidade.tipos_equipamento": 1, "categoria_principal.categoria_id": 1 },
  { name: "idx_tipo_equipamento_categoria" }
);

colecao.createIndex(
  { "referencias_relacionais.correspondencia_tipo_peca": 1 },
  { name: "idx_correspondencia_tipo_peca",
    partialFilterExpression: { "referencias_relacionais.correspondencia_tipo_peca": { $type: "string" } } }
);

colecao.createIndex({ "referencias_relacionais.ids_peca": 1 }, { name: "idx_ids_peca" });
colecao.createIndex({ "referencias_relacionais.ids_orcamento": 1 }, { name: "idx_ids_orcamento" });

colecao.createIndex(
  { palavras_chave: "text", nome: "text", sintomas_associados: "text",
    termos_sinonimos: "text", nomes_alternativos: "text" },
  { name: "idx_busca_textual",
    weights: { palavras_chave: 10, nome: 8, sintomas_associados: 6, termos_sinonimos: 4, nomes_alternativos: 4 },
    default_language: "portuguese" }
);

print("Índices da coleção " + NOME_COLECAO + ":");
colecao.getIndexes().forEach(i => print(" - " + i.name));
print("Documentos atuais: " + colecao.countDocuments());

function criarOuAtualizarColecao(nome, schema) {
  const opcoes = { validator: { $jsonSchema: schema }, validationLevel: "strict", validationAction: "error" };
  if (banco.getCollectionInfos({ name: nome }).length === 0) {
    banco.createCollection(nome, opcoes);
    print("Coleção criada: " + nome);
  } else {
    banco.runCommand(Object.assign({ collMod: nome }, opcoes));
    print("Validador atualizado: " + nome);
  }
}

const objectIdOuNull = { bsonType: ["objectId", "null"] };
criarOuAtualizarColecao("clientes", {
  bsonType: "object", required: ["nome", "contato", "dataCadastro", "ativo"],
  properties: {
    nome: { bsonType: "string", minLength: 2 },
    contato: { bsonType: "object", properties: { telefone: { bsonType: ["string", "null"] }, email: { bsonType: ["string", "null"] } } },
    dataCadastro: { bsonType: "date" }, ativo: { bsonType: "bool" }
  }
});
criarOuAtualizarColecao("aparelhos", {
  bsonType: "object", required: ["clienteId", "tipo", "marca", "modelo", "dataCadastro"],
  properties: {
    clienteId: { bsonType: "objectId" }, tipo: { bsonType: "string", enum: ["notebook", "desktop"] },
    marca: { bsonType: "string" }, modelo: { bsonType: "string" }, numeroSerie: { bsonType: ["string", "null"] },
    dataCadastro: { bsonType: "date" }
  }
});
criarOuAtualizarColecao("ordens_servico", {
  bsonType: "object", required: ["clienteId", "aparelhoId", "usuarioId", "dataEntrada", "descricaoFalha", "status"],
  properties: {
    clienteId: { bsonType: "objectId" }, aparelhoId: { bsonType: "objectId" }, usuarioId: { bsonType: "objectId" },
    dataEntrada: { bsonType: "date" }, dataSaida: { bsonType: ["date", "null"] }, descricaoFalha: { bsonType: "string", minLength: 3 },
    categoriaDefeito: { bsonType: ["string", "null"] }, componenteAfetado: { bsonType: ["string", "null"] },
    status: { bsonType: "string", enum: ["ABERTA", "EM_ANALISE", "AGUARDANDO_APROVACAO", "EM_EXECUCAO", "FINALIZADA", "CANCELADA"] },
    custoReal: { bsonType: ["double", "int", "long", "decimal", "null"], minimum: 0 },
    prazoRealDias: { bsonType: ["double", "int", "long", "decimal", "null"], minimum: 0 }, reincidente: { bsonType: "bool" },
    estimativa: { bsonType: ["object", "null"] }, fotos: { bsonType: "array" }, pecasUtilizadas: { bsonType: "array" }, recomendacoes: { bsonType: "array" }
  }
});
criarOuAtualizarColecao("pecas", {
  bsonType: "object", required: ["nome", "quantidadeEstoque", "estoqueMinimo", "precoCusto", "ativo"],
  properties: {
    nome: { bsonType: "string", minLength: 2 }, quantidadeEstoque: { bsonType: ["int", "long"], minimum: 0 },
    estoqueMinimo: { bsonType: ["int", "long"], minimum: 0 }, precoCusto: { bsonType: ["double", "int", "long", "decimal"], minimum: 0 },
    catalogoPecaId: { bsonType: ["string", "null"] }, ativo: { bsonType: "bool" }
  }
});
criarOuAtualizarColecao("regras_classificacao", {
  bsonType: "object", required: ["palavrasChave", "categoriaDefeito", "componente", "ativo"],
  properties: { palavrasChave: { bsonType: "array", minItems: 1, items: { bsonType: "string" } }, categoriaDefeito: { bsonType: "string" }, componente: { bsonType: "string" }, prioridade: { bsonType: "int", minimum: 0 }, ativo: { bsonType: "bool" } }
});
criarOuAtualizarColecao("regras_estimativa", {
  bsonType: "object", required: ["componente", "marca", "custoMedio", "prazoMedioDias", "quantidadeOS", "ativo"],
  properties: { componente: { bsonType: "string" }, marca: { bsonType: "string" }, custoMedio: { bsonType: ["double", "int", "long", "decimal"], minimum: 0 }, prazoMedioDias: { bsonType: ["double", "int", "long", "decimal"], minimum: 0 }, quantidadeOS: { bsonType: ["int", "long"], minimum: 0 }, ativo: { bsonType: "bool" }, atualizadaEm: { bsonType: "date" } }
});
criarOuAtualizarColecao("regras_recomendacao", {
  bsonType: "object", required: ["categoriaDefeito", "componente", "texto", "mesesSugeridos", "ativo"],
  properties: { categoriaDefeito: { bsonType: ["string", "null"] }, componente: { bsonType: "string" }, texto: { bsonType: "string" }, mesesSugeridos: { bsonType: ["int", "long"], minimum: 0 }, servicoProdutoRelacionado: { bsonType: ["string", "null"] }, ativo: { bsonType: "bool" } }
});
criarOuAtualizarColecao("usuarios", {
  bsonType: "object", required: ["nome", "login", "senhaHash", "perfil", "ativo"],
  properties: { nome: { bsonType: "string" }, login: { bsonType: "string" }, senhaHash: { bsonType: "string" }, perfil: { bsonType: "string", enum: ["tecnico", "gestor"] }, ativo: { bsonType: "bool" } }
});

banco.clientes.createIndex({ nome: 1 }, { name: "idx_cliente_nome" });
banco.aparelhos.createIndex({ clienteId: 1, numeroSerie: 1 }, { name: "idx_aparelho_cliente_serie" });
banco.ordens_servico.createIndex({ clienteId: 1, componenteAfetado: 1, dataEntrada: -1 }, { name: "idx_os_cliente_componente_data" });
banco.ordens_servico.createIndex({ aparelhoId: 1, dataEntrada: -1 }, { name: "idx_os_aparelho_data" });
banco.ordens_servico.createIndex({ status: 1, dataEntrada: -1 }, { name: "idx_os_status_data" });
banco.pecas.createIndex({ nome: 1 }, { name: "idx_peca_estoque_nome" });
banco.pecas.createIndex({ quantidadeEstoque: 1, estoqueMinimo: 1 }, { name: "idx_peca_estoque_minimo" });
banco.pecas.createIndex({ catalogoPecaId: 1 }, { name: "idx_peca_catalogo_ref" });
banco.regras_classificacao.createIndex({ palavrasChave: 1, ativo: 1 }, { name: "idx_regra_classificacao_palavras" });
banco.regras_estimativa.createIndex({ componente: 1, marca: 1 }, { name: "ux_regra_estimativa_componente_marca", unique: true });
banco.regras_recomendacao.createIndex({ categoriaDefeito: 1, componente: 1, ativo: 1 }, { name: "idx_regra_recomendacao" });
banco.usuarios.createIndex({ login: 1 }, { name: "ux_usuario_login", unique: true });
print("Estrutura operacional e índices documentados configurados.");


banco.createCollection('empresa');
banco.createCollection('equipamento');
banco.createCollection('departamento');
banco.createCollection('software');
banco.createCollection('pagamentos');
banco.createCollection('servicos');

banco.empresa.createIndex({ cnpj: 1 }, { name: 'ux_empresa_cnpj', unique: true });
banco.equipamento.createIndex({ num_patrimonio: 1 }, { name: 'ux_equipamento_patrimonio', unique: true });
banco.departamento.createIndex({ id: 1 }, { name: 'ux_departamento_id', unique: true });
banco.software.createIndex({ id: 1 }, { name: 'ux_software_id', unique: true });
banco.pagamentos.createIndex({ id_pagamento: 1 }, { name: 'ux_pagamento_id', unique: true });
banco.servicos.createIndex({ id_servico: 1 }, { name: 'ux_servico_id', unique: true });
