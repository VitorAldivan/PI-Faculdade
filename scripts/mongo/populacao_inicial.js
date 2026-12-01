const banco = db.getSiblingDB("assistencia_tecnica");
const colecao = banco.getCollection("catalogo_pecas");
const documentos = [
  {
    "peca_id": "PEC-0001",
    "nome": "Bateria interna de notebook (íons de lítio / polímero de lítio)",
    "nomes_alternativos": [
      "bateria do notebook",
      "bateria de laptop",
      "battery pack",
      "pack de bateria"
    ],
    "categoria_principal": {
      "categoria_id": "CAT-01",
      "nome": "Alimentação, energia e carregamento"
    },
    "categorias_secundarias": [],
    "descricao": "Acumulador recarregável que alimenta o notebook fora da tomada; pode ser interna (parafusada) ou removível.",
    "tipo_componente": "bateria_recarregavel",
    "fabricante": null,
    "part_numbers": [],
    "especificacoes_tecnicas": {
      "tecnologia": "íons de lítio (Li-ion) ou polímero de lítio (Li-Po)",
      "interfaces_conectores": [
        "conector interno da bateria (varia por modelo)"
      ],
      "padroes_suportados": [],
      "tensao_nominal": null,
      "potencia": null,
      "atributos_especificos": {
        "indicadores_de_desgaste": [
          "capacidade de carga total x capacidade de projeto",
          "contagem de ciclos de carga"
        ],
        "observacao_especificacao": "tensão, capacidade (Wh) e formato dependem do modelo; usar etiqueta/part number"
      }
    },
    "sintomas_associados": [
      "não carrega",
      "bateria dura pouco",
      "desliga sozinho fora da tomada",
      "só liga na tomada",
      "bateria inchada",
      "teclado ou touchpad levantado"
    ],
    "falhas_comuns": [
      "perda de capacidade por desgaste",
      "inchaço da bateria por gás nas células",
      "falha do circuito de proteção/medição"
    ],
    "causas_possiveis": [
      "envelhecimento e ciclos de carga",
      "calor e uso permanente conectado à tomada",
      "carregador inadequado ou defeituoso",
      "impacto mecânico"
    ],
    "diferenciacao_falhas": [
      "capacidade total muito abaixo da de projeto com o notebook ligando normalmente na tomada sugere bateria; se não carrega com carregador testado, investigar conector de carga e placa-mãe",
      "carcaça deformada ou teclado levantado indica bateria inchada (risco de segurança)"
    ],
    "testes_diagnosticos": [
      {
        "teste": "Gerar o relatório de bateria do Windows (powercfg /batteryreport) e comparar capacidade de projeto com capacidade de carga total",
        "ferramentas": [
          "Windows (powercfg)"
        ],
        "nivel_exigido": "usuario"
      },
      {
        "teste": "Inspecionar inchaço ou deformação da carcaça, sem pressionar nem perfurar a bateria",
        "ferramentas": [
          "inspeção visual"
        ],
        "nivel_exigido": "usuario"
      },
      {
        "teste": "Testar com carregador reconhecidamente bom, com e sem a bateria conectada (se o modelo permitir)",
        "ferramentas": [
          "carregador de teste"
        ],
        "nivel_exigido": "tecnico"
      }
    ],
    "manutencao": {
      "cuidados_tecnicos": [
        "bateria inchada: parar de usar e de carregar; não perfurar, dobrar ou pressionar; remoção por profissional ou conforme manual",
        "descartar em ponto de coleta apropriado para baterias de lítio"
      ],
      "possiveis_solucoes": [
        "substituir por bateria compatível com o part number do equipamento"
      ],
      "criterios_substituicao": [
        "bateria inchada",
        "capacidade total muito inferior à de projeto com autonomia insuficiente",
        "falha de carga confirmada com carregador e conector testados"
      ]
    },
    "compatibilidade": {
      "tipos_equipamento": [
        "notebook"
      ],
      "fabricantes_compativeis": [],
      "modelos_compativeis": [],
      "interfaces_padroes_requeridos": [],
      "restricoes": [
        "compatibilidade depende do part number e do modelo exato",
        "baterias genéricas podem divergir em conector, formato e circuito de proteção"
      ],
      "observacoes": "Verificar o part number e o modelo exato do equipamento antes da compra.",
      "status_verificacao": "requer_verificacao_por_modelo"
    },
    "termos_sinonimos": [
      "battery",
      "bateria viciada",
      "pack de baterias"
    ],
    "componentes_relacionados": [
      {
        "peca_id": "PEC-0002",
        "relacao": "carregador que alimenta e carrega a bateria"
      },
      {
        "peca_id": "PEC-0004",
        "relacao": "conector de carga que entrega energia ao notebook"
      },
      {
        "peca_id": "PEC-0013",
        "relacao": "circuito integrado de carga na placa-mãe"
      }
    ],
    "palavras_chave": [
      "bateria interna de notebook",
      "bateria do notebook",
      "bateria de laptop",
      "battery pack",
      "pack de bateria",
      "bateria",
      "bateria de notebook",
      "bateria inchada",
      "não carrega",
      "nao carrega",
      "só liga na tomada",
      "so liga na tomada",
      "desliga sozinho",
      "autonomia",
      "porcentagem travada",
      "ciclos de carga",
      "li-ion",
      "bateria viciada",
      "battery",
      "pack de baterias",
      "bateria dura pouco",
      "desliga sozinho fora da tomada",
      "teclado ou touchpad levantado"
    ],
    "referencias_relacionais": {
      "correspondencia_tipo_peca": "Bateria",
      "ids_peca": [],
      "ids_orcamento": []
    },
    "integracao_projeto": {
      "componente_afetado": "bateria"
    },
    "rastreabilidade": {
      "data_criacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "data_atualizacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "origem_informacoes": [
        "pesquisa_web",
        "conhecimento_tecnico_geral",
        "anexos_do_projeto"
      ],
      "classificacao_informacoes": {
        "identificacao": "inferencia_tecnica",
        "especificacoes_tecnicas": "inferencia_tecnica",
        "sintomas_e_falhas": "fonte_externa",
        "diagnostico_e_manutencao": "fonte_externa",
        "compatibilidade": "nao_verificada",
        "referencias_relacionais": "verificada_nos_anexos"
      },
      "fontes_referencia": [
        {
          "id": "F13",
          "titulo": "How-To Geek: battery health report no Windows (powercfg)",
          "url": "https://www.howtogeek.com/217010/how-to-generate-a-battery-health-report-on-windows-8-or-windows-10/"
        },
        {
          "id": "F14",
          "titulo": "TechRepublic: battery status and history in Windows",
          "url": "https://www.techrepublic.com/article/how-to-check-your-battery-status-and-history-in-windows/"
        },
        {
          "id": "F15",
          "titulo": "Micro Center: Laptop battery swelling",
          "url": "https://www.microcenter.com/site/content/laptop-battery-swelling.aspx"
        },
        {
          "id": "F16",
          "titulo": "Macworld: Beware the bulgy battery",
          "url": "https://www.macworld.com/article/3162109/consumer-electronics/beware-the-bulgy-battery-lithium-ion-batteries-removed-from-laptops-can-still-be-dangerous.html"
        },
        {
          "id": "F03",
          "titulo": "Onsitego: white paper sobre problemas de notebooks (IndiaTV News)",
          "url": "https://www.indiatvnews.com/technology/news-82-pc-of-laptop-problems-are-hardware-related-report-693176"
        },
        {
          "id": "ANX01",
          "titulo": "Anexo do projeto: Anotações_para_o_Banco_de_Dados_No-SQL.pdf",
          "url": null
        }
      ],
      "nivel_confianca": "media",
      "observacoes": null
    }
  },
  {
    "peca_id": "PEC-0002",
    "nome": "Carregador (adaptador AC/DC) de notebook",
    "nomes_alternativos": [
      "fonte do notebook",
      "carregador de laptop",
      "adaptador de energia",
      "power adapter"
    ],
    "categoria_principal": {
      "categoria_id": "CAT-01",
      "nome": "Alimentação, energia e carregamento"
    },
    "categorias_secundarias": [],
    "descricao": "Fonte externa que converte a tensão da rede em tensão contínua para alimentar o notebook e carregar a bateria.",
    "tipo_componente": "fonte_externa",
    "fabricante": null,
    "part_numbers": [],
    "especificacoes_tecnicas": {
      "tecnologia": "fonte chaveada AC/DC externa",
      "interfaces_conectores": [
        "plugue DC (barrel ou conector proprietário)",
        "USB-C com USB Power Delivery em modelos compatíveis"
      ],
      "padroes_suportados": [
        "USB Power Delivery (modelos USB-C)"
      ],
      "tensao_nominal": null,
      "potencia": null,
      "atributos_especificos": {
        "observacao_especificacao": "tensão, corrente e plugue variam por modelo e devem corresponder à etiqueta do equipamento"
      }
    },
    "sintomas_associados": [
      "não carrega",
      "carregador esquenta muito",
      "luz do carregador apagada",
      "só funciona mexendo no cabo",
      "cheiro de queimado",
      "cabo rompido ou desencapado"
    ],
    "falhas_comuns": [
      "cabo partido junto ao plugue",
      "falha do circuito interno da fonte",
      "mau contato no plugue"
    ],
    "causas_possiveis": [
      "dobras e tração no cabo",
      "sobreaquecimento",
      "oscilações na rede elétrica",
      "uso de carregador fora da especificação"
    ],
    "diferenciacao_falhas": [
      "carregador funcionando em outro notebook compatível, mas sem carregar no equipamento do cliente, desloca a suspeita para conector de carga ou placa-mãe"
    ],
    "testes_diagnosticos": [
      {
        "teste": "Testar o carregador em equipamento compatível sabidamente funcional",
        "ferramentas": [
          "notebook de teste"
        ],
        "nivel_exigido": "tecnico"
      },
      {
        "teste": "Medir a tensão de saída com multímetro e comparar com a etiqueta, sem abrir a fonte",
        "ferramentas": [
          "multímetro"
        ],
        "nivel_exigido": "tecnico"
      },
      {
        "teste": "Inspecionar cabo e plugue: rompimento, derretimento, cheiro de queimado",
        "ferramentas": [
          "inspeção visual"
        ],
        "nivel_exigido": "usuario"
      }
    ],
    "manutencao": {
      "cuidados_tecnicos": [
        "não abrir a fonte: há tensões perigosas e capacitores que retêm carga",
        "não usar carregador com cabo desencapado ou plástico derretido"
      ],
      "possiveis_solucoes": [
        "substituir por carregador com tensão, corrente mínima, polaridade e plugue compatíveis (preferir original ou homologado)"
      ],
      "criterios_substituicao": [
        "cabo danificado ou aquecimento anormal",
        "tensão de saída fora da especificação",
        "falha confirmada em teste com equipamento compatível"
      ]
    },
    "compatibilidade": {
      "tipos_equipamento": [
        "notebook"
      ],
      "fabricantes_compativeis": [],
      "modelos_compativeis": [],
      "interfaces_padroes_requeridos": [
        "plugue DC compatível ou USB-C PD"
      ],
      "restricoes": [
        "tensão, corrente e polaridade devem corresponder à etiqueta do equipamento",
        "plugue deve ser fisicamente compatível com o conector de carga"
      ],
      "observacoes": "Verificar o part number e o modelo exato do equipamento antes da compra.",
      "status_verificacao": "requer_verificacao_por_modelo"
    },
    "termos_sinonimos": [
      "adaptador AC",
      "power adapter",
      "fonte de notebook"
    ],
    "componentes_relacionados": [
      {
        "peca_id": "PEC-0001",
        "relacao": "bateria carregada por este carregador"
      },
      {
        "peca_id": "PEC-0004",
        "relacao": "conector de carga que recebe o plugue"
      },
      {
        "peca_id": "PEC-0013",
        "relacao": "controlador de carga na placa-mãe"
      }
    ],
    "palavras_chave": [
      "carregador",
      "fonte do notebook",
      "carregador de laptop",
      "adaptador de energia",
      "power adapter",
      "adaptador",
      "carregador não carrega",
      "carregador nao carrega",
      "luz do carregador apagada",
      "carregador esquentando",
      "fio do carregador",
      "sem energia",
      "adaptador ac",
      "fonte de notebook",
      "não carrega",
      "nao carrega",
      "carregador esquenta muito",
      "só funciona mexendo no cabo",
      "so funciona mexendo no cabo",
      "cheiro de queimado",
      "cabo rompido ou desencapado"
    ],
    "referencias_relacionais": {
      "correspondencia_tipo_peca": "Fonte",
      "ids_peca": [],
      "ids_orcamento": []
    },
    "integracao_projeto": {
      "componente_afetado": "fonte"
    },
    "rastreabilidade": {
      "data_criacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "data_atualizacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "origem_informacoes": [
        "pesquisa_web",
        "conhecimento_tecnico_geral",
        "anexos_do_projeto"
      ],
      "classificacao_informacoes": {
        "identificacao": "inferencia_tecnica",
        "especificacoes_tecnicas": "inferencia_tecnica",
        "sintomas_e_falhas": "inferencia_tecnica",
        "diagnostico_e_manutencao": "inferencia_tecnica",
        "compatibilidade": "nao_verificada",
        "referencias_relacionais": "inferencia_tecnica"
      },
      "fontes_referencia": [
        {
          "id": "F03",
          "titulo": "Onsitego: white paper sobre problemas de notebooks (IndiaTV News)",
          "url": "https://www.indiatvnews.com/technology/news-82-pc-of-laptop-problems-are-hardware-related-report-693176"
        },
        {
          "id": "ANX01",
          "titulo": "Anexo do projeto: Anotações_para_o_Banco_de_Dados_No-SQL.pdf",
          "url": null
        }
      ],
      "nivel_confianca": "media",
      "observacoes": null
    }
  },
  {
    "peca_id": "PEC-0003",
    "nome": "Fonte de alimentação ATX (PSU) para desktop",
    "nomes_alternativos": [
      "fonte do computador",
      "fonte ATX",
      "fonte de PC",
      "PSU",
      "fonte chaveada"
    ],
    "categoria_principal": {
      "categoria_id": "CAT-01",
      "nome": "Alimentação, energia e carregamento"
    },
    "categorias_secundarias": [],
    "descricao": "Converte a tensão da rede em tensões contínuas que alimentam placa-mãe, discos, ventoinhas e placas de expansão do desktop.",
    "tipo_componente": "fonte_interna",
    "fabricante": null,
    "part_numbers": [],
    "especificacoes_tecnicas": {
      "tecnologia": "fonte chaveada (SMPS) padrão ATX",
      "interfaces_conectores": [
        "conector principal de 24 pinos",
        "conector de CPU (+12 V)",
        "conectores SATA e periféricos",
        "conectores PCIe (conforme modelo)"
      ],
      "padroes_suportados": [
        "ATX (conector principal de 24 pinos)"
      ],
      "tensao_nominal": "trilhos +3,3 V, +5 V, +12 V, −12 V e +5 VSB (standby)",
      "potencia": null,
      "atributos_especificos": {
        "sinais_de_controle": [
          "PS_ON (liga/desliga)",
          "PWR_OK (power good)"
        ],
        "observacao_especificacao": "potência (W), eficiência e conectores variam por modelo"
      }
    },
    "sintomas_associados": [
      "computador não liga",
      "liga e desliga sozinho",
      "reinicia sob carga",
      "cheiro de queimado",
      "ruído alto da fonte",
      "ventoinha da fonte parada"
    ],
    "falhas_comuns": [
      "tensões fora da tolerância sob carga",
      "falha do circuito de partida (PS_ON/PWR_OK)",
      "ventoinha parada e superaquecimento"
    ],
    "causas_possiveis": [
      "capacitores envelhecidos",
      "poeira e superaquecimento",
      "potência insuficiente para a configuração",
      "surtos na rede elétrica"
    ],
    "diferenciacao_falhas": [
      "sem qualquer sinal de vida com cabo e tomada testados aponta fonte, botão ou placa-mãe; o testador de fonte separa os casos",
      "reinicializações apenas sob carga pesada sugerem fonte subdimensionada ou degradada"
    ],
    "testes_diagnosticos": [
      {
        "teste": "Testar com testador de fonte ATX (LEDs de trilhos e sinal de power good)",
        "ferramentas": [
          "testador de fonte ATX"
        ],
        "nivel_exigido": "tecnico"
      },
      {
        "teste": "Medir os trilhos com multímetro sob carga adequada e comparar com a tolerância da especificação (tipicamente ±5% nos trilhos principais)",
        "ferramentas": [
          "multímetro"
        ],
        "nivel_exigido": "tecnico"
      },
      {
        "teste": "Verificar poeira e ventoinha externamente, sem abrir a fonte",
        "ferramentas": [
          "inspeção visual"
        ],
        "nivel_exigido": "usuario"
      }
    ],
    "manutencao": {
      "cuidados_tecnicos": [
        "nunca abrir a fonte: capacitores podem reter tensão perigosa mesmo desligada",
        "testes com a fonte energizada apenas por técnico com equipamento adequado"
      ],
      "possiveis_solucoes": [
        "substituir por fonte de potência e conectores compatíveis com a configuração",
        "verificar cabo de força e tomada antes de condenar a fonte"
      ],
      "criterios_substituicao": [
        "tensões fora de tolerância",
        "ventoinha travada ou ruído anormal persistente",
        "cheiro de queimado, inchaço ou dano visível"
      ]
    },
    "compatibilidade": {
      "tipos_equipamento": [
        "desktop"
      ],
      "fabricantes_compativeis": [],
      "modelos_compativeis": [],
      "interfaces_padroes_requeridos": [
        "ATX 24 pinos",
        "conector de CPU +12 V"
      ],
      "restricoes": [
        "potência e conectores (CPU, PCIe, SATA) devem atender à configuração",
        "formato (ATX, SFX etc.) deve caber no gabinete"
      ],
      "observacoes": "Verificar o part number e o modelo exato do equipamento antes da compra.",
      "status_verificacao": "requer_verificacao_por_modelo"
    },
    "termos_sinonimos": [
      "PSU",
      "fonte de PC",
      "fonte chaveada",
      "power supply"
    ],
    "componentes_relacionados": [
      {
        "peca_id": "PEC-0006",
        "relacao": "cabo de força que alimenta a fonte"
      },
      {
        "peca_id": "PEC-0008",
        "relacao": "placa-mãe alimentada pelo conector de 24 pinos"
      },
      {
        "peca_id": "PEC-0036",
        "relacao": "ventilação do gabinete que ajuda a arrefecer a fonte"
      }
    ],
    "palavras_chave": [
      "fonte de alimentação atx",
      "fonte de alimentacao atx",
      "fonte do computador",
      "fonte atx",
      "fonte de pc",
      "psu",
      "fonte chaveada",
      "fonte",
      "computador não liga",
      "computador nao liga",
      "desliga sozinho",
      "reinicia sozinho",
      "cheiro de queimado",
      "fonte barulhenta",
      "sem sinal de vida",
      "power supply",
      "liga e desliga sozinho",
      "reinicia sob carga",
      "ruído alto da fonte",
      "ruido alto da fonte",
      "ventoinha da fonte parada"
    ],
    "referencias_relacionais": {
      "correspondencia_tipo_peca": "Fonte",
      "ids_peca": [],
      "ids_orcamento": []
    },
    "integracao_projeto": {
      "componente_afetado": "fonte"
    },
    "rastreabilidade": {
      "data_criacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "data_atualizacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "origem_informacoes": [
        "pesquisa_web",
        "conhecimento_tecnico_geral",
        "anexos_do_projeto"
      ],
      "classificacao_informacoes": {
        "identificacao": "inferencia_tecnica",
        "especificacoes_tecnicas": "fonte_externa",
        "sintomas_e_falhas": "inferencia_tecnica",
        "diagnostico_e_manutencao": "inferencia_tecnica",
        "compatibilidade": "nao_verificada",
        "referencias_relacionais": "inferencia_tecnica"
      },
      "fontes_referencia": [
        {
          "id": "F23",
          "titulo": "Industry Electronics: ATX 24-pin connector",
          "url": "https://industry-electronics.com/connectors/internal/atx-24-pin"
        },
        {
          "id": "F24",
          "titulo": "SMPS.us: Computer power supply connectors and pinouts",
          "url": "https://smps.us/power-connectors.html"
        },
        {
          "id": "ANX01",
          "titulo": "Anexo do projeto: Anotações_para_o_Banco_de_Dados_No-SQL.pdf",
          "url": null
        }
      ],
      "nivel_confianca": "media",
      "observacoes": null
    }
  },
  {
    "peca_id": "PEC-0004",
    "nome": "Conector de carga DC (DC jack) de notebook",
    "nomes_alternativos": [
      "conector de energia",
      "jack de carga",
      "entrada do carregador",
      "DC-in",
      "conector DC"
    ],
    "categoria_principal": {
      "categoria_id": "CAT-01",
      "nome": "Alimentação, energia e carregamento"
    },
    "categorias_secundarias": [
      {
        "categoria_id": "CAT-03",
        "nome": "Portas, conectores e comunicação"
      }
    ],
    "descricao": "Conector em que o plugue do carregador é ligado ao notebook; pode ser soldado na placa-mãe ou ser módulo com cabo, conforme o modelo.",
    "tipo_componente": "conector_energia",
    "fabricante": null,
    "part_numbers": [],
    "especificacoes_tecnicas": {
      "tecnologia": "conector de alimentação DC",
      "interfaces_conectores": [
        "plugue do carregador (barrel/proprietário)",
        "módulo com cabo (pigtail) ou placa filha, conforme o modelo"
      ],
      "padroes_suportados": [],
      "atributos_especificos": {
        "formatos": [
          "soldado na placa-mãe",
          "módulo com cabo (pigtail)",
          "placa filha"
        ],
        "observacao_especificacao": "formato e posição variam por modelo"
      }
    },
    "sintomas_associados": [
      "não carrega",
      "carrega só em certa posição do plugue",
      "faísca ao conectar",
      "plugue frouxo",
      "luz de carga pisca",
      "carregador esquenta no plugue"
    ],
    "falhas_comuns": [
      "folga ou mau contato interno",
      "solda trincada",
      "pino central danificado"
    ],
    "causas_possiveis": [
      "tração no cabo do carregador",
      "desgaste por uso",
      "impacto no plugue"
    ],
    "diferenciacao_falhas": [
      "carregador e bateria bons, mas o carregamento oscila ao mexer no plugue, apontam o conector; com carregador e conector bons e sem carga, investigar controlador de carga na placa-mãe"
    ],
    "testes_diagnosticos": [
      {
        "teste": "Inspecionar o encaixe: folga, plugue solto, sinais de queima",
        "ferramentas": [
          "inspeção visual"
        ],
        "nivel_exigido": "usuario"
      },
      {
        "teste": "Verificar continuidade e tensão no conector com multímetro",
        "ferramentas": [
          "multímetro"
        ],
        "nivel_exigido": "tecnico"
      },
      {
        "teste": "Testar com carregador sabidamente bom",
        "ferramentas": [
          "carregador de teste"
        ],
        "nivel_exigido": "tecnico"
      }
    ],
    "manutencao": {
      "cuidados_tecnicos": [
        "desconectar bateria e carregador antes de intervir",
        "evitar curto-circuito ao medir"
      ],
      "possiveis_solucoes": [
        "substituir o conector ou o módulo com cabo",
        "ressoldar o conector (técnico qualificado)"
      ],
      "criterios_substituicao": [
        "conector com folga que impede carregamento estável",
        "pinos quebrados ou queimados"
      ]
    },
    "compatibilidade": {
      "tipos_equipamento": [
        "notebook"
      ],
      "fabricantes_compativeis": [],
      "modelos_compativeis": [],
      "interfaces_padroes_requeridos": [
        "plugue do carregador original"
      ],
      "restricoes": [
        "formato e posição variam por modelo",
        "soldado exige solda; módulo exige part number exato"
      ],
      "observacoes": "Verificar o part number e o modelo exato do equipamento antes da compra.",
      "status_verificacao": "requer_verificacao_por_modelo"
    },
    "termos_sinonimos": [
      "jack de energia",
      "DC-in",
      "power jack"
    ],
    "componentes_relacionados": [
      {
        "peca_id": "PEC-0002",
        "relacao": "carregador conectado ao jack"
      },
      {
        "peca_id": "PEC-0001",
        "relacao": "bateria que depende da carga recebida"
      },
      {
        "peca_id": "PEC-0013",
        "relacao": "controlador de carga"
      }
    ],
    "palavras_chave": [
      "conector de carga dc",
      "conector de energia",
      "jack de carga",
      "entrada do carregador",
      "dc-in",
      "conector dc",
      "conector de carga",
      "dc jack",
      "não carrega",
      "nao carrega",
      "plugue frouxo",
      "carregador frouxo",
      "mau contato carregador",
      "carregador faísca",
      "carregador faisca",
      "jack de energia",
      "power jack",
      "carrega só em certa posição do plugue",
      "carrega so em certa posicao do plugue",
      "faísca ao conectar",
      "faisca ao conectar",
      "luz de carga pisca",
      "carregador esquenta no plugue"
    ],
    "referencias_relacionais": {
      "correspondencia_tipo_peca": "Conector de carga",
      "ids_peca": [],
      "ids_orcamento": []
    },
    "integracao_projeto": {
      "componente_afetado": "conector de carga"
    },
    "rastreabilidade": {
      "data_criacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "data_atualizacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "origem_informacoes": [
        "pesquisa_web",
        "conhecimento_tecnico_geral",
        "anexos_do_projeto"
      ],
      "classificacao_informacoes": {
        "identificacao": "inferencia_tecnica",
        "especificacoes_tecnicas": "inferencia_tecnica",
        "sintomas_e_falhas": "inferencia_tecnica",
        "diagnostico_e_manutencao": "inferencia_tecnica",
        "compatibilidade": "nao_verificada",
        "referencias_relacionais": "verificada_nos_anexos"
      },
      "fontes_referencia": [
        {
          "id": "F03",
          "titulo": "Onsitego: white paper sobre problemas de notebooks (IndiaTV News)",
          "url": "https://www.indiatvnews.com/technology/news-82-pc-of-laptop-problems-are-hardware-related-report-693176"
        },
        {
          "id": "ANX01",
          "titulo": "Anexo do projeto: Anotações_para_o_Banco_de_Dados_No-SQL.pdf",
          "url": null
        }
      ],
      "nivel_confianca": "media",
      "observacoes": null
    }
  },
  {
    "peca_id": "PEC-0005",
    "nome": "Bateria CMOS (célula CR2032)",
    "nomes_alternativos": [
      "pilha da placa-mãe",
      "bateria da BIOS",
      "pilha CMOS",
      "bateria RTC"
    ],
    "categoria_principal": {
      "categoria_id": "CAT-01",
      "nome": "Alimentação, energia e carregamento"
    },
    "categorias_secundarias": [
      {
        "categoria_id": "CAT-02",
        "nome": "Placa-mãe e componentes eletrônicos"
      }
    ],
    "descricao": "Pilha tipo moeda que mantém o relógio de tempo real e, em muitos equipamentos, configurações da BIOS com o computador desligado.",
    "tipo_componente": "bateria_primaria",
    "fabricante": null,
    "part_numbers": [],
    "especificacoes_tecnicas": {
      "tecnologia": "lítio (pilha tipo moeda, não recarregável)",
      "interfaces_conectores": [
        "suporte na placa-mãe ou conector com cabo em alguns notebooks"
      ],
      "padroes_suportados": [
        "CR2032 (formato usual em desktops, não universal)"
      ],
      "tensao_nominal": "3 V nominal",
      "dimensoes": "cerca de 20 mm de diâmetro (CR2032)",
      "atributos_especificos": {
        "observacao_especificacao": "em notebooks pode haver pilha com cabo e conector próprio; conferir o modelo"
      }
    },
    "sintomas_associados": [
      "data e hora erradas",
      "relógio volta para data antiga",
      "configurações da BIOS voltam ao padrão",
      "erro CMOS checksum",
      "aviso de bateria do sistema baixa",
      "ordem de boot reinicia"
    ],
    "falhas_comuns": [
      "pilha descarregada",
      "mau contato no suporte"
    ],
    "causas_possiveis": [
      "fim de vida útil da célula",
      "equipamento muito tempo sem energia",
      "contato oxidado"
    ],
    "diferenciacao_falhas": [
      "data errada somente após o equipamento ficar desligado e sem energia aponta CMOS; data errada com o equipamento ligado pode ser sincronização ou software"
    ],
    "testes_diagnosticos": [
      {
        "teste": "Verificar se data e hora se mantêm na BIOS após desligar e retirar da tomada por alguns minutos",
        "ferramentas": [
          "BIOS/UEFI"
        ],
        "nivel_exigido": "usuario"
      },
      {
        "teste": "Medir a tensão da pilha com multímetro (valor próximo de 3 V indica carga)",
        "ferramentas": [
          "multímetro"
        ],
        "nivel_exigido": "tecnico"
      }
    ],
    "manutencao": {
      "cuidados_tecnicos": [
        "desligar e desconectar da tomada (e da bateria, em notebooks) antes de abrir",
        "anotar configurações da BIOS antes da troca e respeitar a polaridade",
        "descartar a pilha em coleta apropriada"
      ],
      "possiveis_solucoes": [
        "substituir por pilha do mesmo tipo",
        "reconfigurar data, hora e opções da BIOS após a troca"
      ],
      "criterios_substituicao": [
        "pilha com tensão muito baixa",
        "sintomas recorrentes de perda de configuração"
      ]
    },
    "compatibilidade": {
      "tipos_equipamento": [
        "desktop",
        "notebook"
      ],
      "fabricantes_compativeis": [],
      "modelos_compativeis": [],
      "interfaces_padroes_requeridos": [
        "suporte CR2032 ou conector com cabo"
      ],
      "restricoes": [
        "o tipo deve corresponder ao especificado pelo fabricante (CR2032 é o mais comum, não universal)",
        "alguns notebooks usam pilha com cabo e conector"
      ],
      "observacoes": "Verificar o part number e o modelo exato do equipamento antes da compra.",
      "status_verificacao": "requer_verificacao_por_modelo"
    },
    "termos_sinonimos": [
      "pilha CMOS",
      "bateria da BIOS",
      "bateria RTC",
      "coin cell"
    ],
    "componentes_relacionados": [
      {
        "peca_id": "PEC-0007",
        "relacao": "placa-mãe de notebook que abriga a pilha"
      },
      {
        "peca_id": "PEC-0008",
        "relacao": "placa-mãe de desktop que abriga a pilha"
      },
      {
        "peca_id": "PEC-0010",
        "relacao": "firmware BIOS/UEFI que depende do relógio e das configurações mantidos"
      }
    ],
    "palavras_chave": [
      "bateria cmos",
      "pilha da placa-mãe",
      "pilha da placa-mae",
      "bateria da bios",
      "pilha cmos",
      "bateria rtc",
      "cr2032",
      "data e hora erradas",
      "bios resetando",
      "cmos checksum error",
      "relógio atrasado",
      "relogio atrasado",
      "pilha da bios",
      "coin cell",
      "relógio volta para data antiga",
      "relogio volta para data antiga",
      "configurações da bios voltam ao padrão",
      "configuracoes da bios voltam ao padrao",
      "erro cmos checksum",
      "aviso de bateria do sistema baixa",
      "ordem de boot reinicia"
    ],
    "referencias_relacionais": {
      "correspondencia_tipo_peca": null,
      "ids_peca": [],
      "ids_orcamento": []
    },
    "integracao_projeto": {
      "componente_afetado": "bateria cmos"
    },
    "rastreabilidade": {
      "data_criacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "data_atualizacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "origem_informacoes": [
        "pesquisa_web",
        "conhecimento_tecnico_geral",
        "anexos_do_projeto"
      ],
      "classificacao_informacoes": {
        "identificacao": "inferencia_tecnica",
        "especificacoes_tecnicas": "fonte_externa",
        "sintomas_e_falhas": "fonte_externa",
        "diagnostico_e_manutencao": "inferencia_tecnica",
        "compatibilidade": "nao_verificada",
        "referencias_relacionais": "verificada_nos_anexos"
      },
      "fontes_referencia": [
        {
          "id": "F11",
          "titulo": "Dell Support: CMOS battery (KB 000135183)",
          "url": "https://www.dell.com/support/kbdoc/pt-br/000135183/een-cmos-knoopcelbatterij-vervangen-op-uw-dell-computer?lang=en"
        },
        {
          "id": "F12",
          "titulo": "HP Tech Takes: What is a CMOS battery",
          "url": "https://hp.com/us-en/shop/tech-takes/what-is-cmos-battery-how-to-remove-and-replace"
        },
        {
          "id": "ANX01",
          "titulo": "Anexo do projeto: Anotações_para_o_Banco_de_Dados_No-SQL.pdf",
          "url": null
        }
      ],
      "nivel_confianca": "alta",
      "observacoes": null
    }
  },
  {
    "peca_id": "PEC-0006",
    "nome": "Cabo de alimentação AC (cabo de força)",
    "nomes_alternativos": [
      "cabo de força",
      "cabo de energia",
      "cabo da fonte",
      "power cord"
    ],
    "categoria_principal": {
      "categoria_id": "CAT-01",
      "nome": "Alimentação, energia e carregamento"
    },
    "categorias_secundarias": [
      {
        "categoria_id": "CAT-03",
        "nome": "Portas, conectores e comunicação"
      }
    ],
    "descricao": "Cabo removível que liga a fonte do desktop (ou o carregador do notebook, quando aplicável) à tomada da rede elétrica.",
    "tipo_componente": "cabo_energia",
    "fabricante": null,
    "part_numbers": [],
    "especificacoes_tecnicas": {
      "tecnologia": "cabo de alimentação AC",
      "interfaces_conectores": [
        "plugue de tomada (padrão do país)",
        "conector do equipamento (varia por fonte/carregador)"
      ],
      "padroes_suportados": [],
      "atributos_especificos": {
        "observacao_especificacao": "corrente nominal e tipo de conector variam conforme a fonte ou o carregador"
      }
    },
    "sintomas_associados": [
      "computador não liga",
      "fonte sem energia",
      "luz do carregador apagada",
      "cabo quente",
      "mau contato na tomada",
      "plugue danificado"
    ],
    "falhas_comuns": [
      "condutor rompido internamente",
      "plugue danificado"
    ],
    "causas_possiveis": [
      "dobras e tração",
      "desgaste do plugue",
      "aquecimento por mau contato"
    ],
    "diferenciacao_falhas": [
      "trocar o cabo por outro conhecidamente bom e testar a tomada antes de suspeitar da fonte"
    ],
    "testes_diagnosticos": [
      {
        "teste": "Testar a tomada e o cabo por substituição com cabo conhecido",
        "ferramentas": [
          "cabo de teste"
        ],
        "nivel_exigido": "usuario"
      },
      {
        "teste": "Verificar continuidade dos condutores com multímetro, com o cabo desconectado",
        "ferramentas": [
          "multímetro"
        ],
        "nivel_exigido": "tecnico"
      }
    ],
    "manutencao": {
      "cuidados_tecnicos": [
        "desconectar da tomada antes de manusear",
        "não usar cabo com isolamento exposto"
      ],
      "possiveis_solucoes": [
        "substituir por cabo com plugue, conector e corrente adequados"
      ],
      "criterios_substituicao": [
        "isolamento danificado",
        "falha de continuidade ou aquecimento anormal"
      ]
    },
    "compatibilidade": {
      "tipos_equipamento": [
        "desktop",
        "notebook"
      ],
      "fabricantes_compativeis": [],
      "modelos_compativeis": [],
      "interfaces_padroes_requeridos": [],
      "restricoes": [
        "o conector do lado do equipamento deve ser compatível",
        "a corrente nominal do cabo deve atender ao equipamento"
      ],
      "observacoes": "Verificar o part number e o modelo exato do equipamento antes da compra.",
      "status_verificacao": "requer_verificacao_por_modelo"
    },
    "termos_sinonimos": [
      "power cord",
      "cabo de tomada",
      "cabo AC"
    ],
    "componentes_relacionados": [
      {
        "peca_id": "PEC-0003",
        "relacao": "fonte de desktop alimentada pelo cabo"
      },
      {
        "peca_id": "PEC-0002",
        "relacao": "carregador de notebook alimentado pelo cabo"
      }
    ],
    "palavras_chave": [
      "cabo de alimentação ac",
      "cabo de alimentacao ac",
      "cabo de força",
      "cabo de forca",
      "cabo de energia",
      "cabo da fonte",
      "power cord",
      "computador não liga",
      "computador nao liga",
      "sem energia",
      "plugue",
      "tomada",
      "cabo danificado",
      "cabo de tomada",
      "cabo ac",
      "fonte sem energia",
      "luz do carregador apagada",
      "cabo quente",
      "mau contato na tomada",
      "plugue danificado"
    ],
    "referencias_relacionais": {
      "correspondencia_tipo_peca": null,
      "ids_peca": [],
      "ids_orcamento": []
    },
    "integracao_projeto": {
      "componente_afetado": "cabo de forca"
    },
    "rastreabilidade": {
      "data_criacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "data_atualizacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "origem_informacoes": [
        "conhecimento_tecnico_geral",
        "anexos_do_projeto"
      ],
      "classificacao_informacoes": {
        "identificacao": "inferencia_tecnica",
        "especificacoes_tecnicas": "inferencia_tecnica",
        "sintomas_e_falhas": "inferencia_tecnica",
        "diagnostico_e_manutencao": "inferencia_tecnica",
        "compatibilidade": "nao_verificada",
        "referencias_relacionais": "verificada_nos_anexos"
      },
      "fontes_referencia": [
        {
          "id": "ANX01",
          "titulo": "Anexo do projeto: Anotações_para_o_Banco_de_Dados_No-SQL.pdf",
          "url": null
        }
      ],
      "nivel_confianca": "media",
      "observacoes": "Item básico de verificação inicial; sem fonte externa específica (inferência técnica)."
    }
  },
  {
    "peca_id": "PEC-0007",
    "nome": "Placa-mãe de notebook (mainboard)",
    "nomes_alternativos": [
      "placa mãe do notebook",
      "placa lógica",
      "mainboard",
      "motherboard de notebook",
      "logic board"
    ],
    "categoria_principal": {
      "categoria_id": "CAT-02",
      "nome": "Placa-mãe e componentes eletrônicos"
    },
    "categorias_secundarias": [],
    "descricao": "Placa principal do notebook que integra circuitos de energia, conexões e, conforme o modelo, memória, processador e controladores soldados.",
    "tipo_componente": "placa_principal",
    "fabricante": null,
    "part_numbers": [],
    "especificacoes_tecnicas": {
      "tecnologia": "placa de circuito impresso com circuitos integrados e componentes SMD",
      "interfaces_conectores": [
        "conectores de bateria, tela, teclado/touchpad, armazenamento, memória, Wi-Fi e portas (conforme modelo)"
      ],
      "padroes_suportados": [],
      "atributos_especificos": {
        "observacao_especificacao": "layout, chipset e itens soldados variam por modelo e revisão da placa"
      }
    },
    "sintomas_associados": [
      "não liga",
      "liga e desliga",
      "sem vídeo",
      "não carrega",
      "reinicia sozinho",
      "superaquece",
      "portas não funcionam"
    ],
    "falhas_comuns": [
      "curto-circuito ou falha nas trilhas de energia",
      "falhas de solda em componentes BGA",
      "dano por líquido ou sobretensão"
    ],
    "causas_possiveis": [
      "líquido derramado",
      "queda ou impacto",
      "superaquecimento",
      "carregador inadequado ou surto elétrico"
    ],
    "diferenciacao_falhas": [
      "antes de condenar a placa-mãe, validar carregador, bateria, memória e armazenamento: defeitos nesses itens imitam falha de placa"
    ],
    "testes_diagnosticos": [
      {
        "teste": "Eliminar causas simples: carregador bom, sem bateria (se o modelo permitir), memória e armazenamento testados",
        "ferramentas": [
          "carregador de teste",
          "memória de teste"
        ],
        "nivel_exigido": "tecnico"
      },
      {
        "teste": "Inspeção visual ampliada: corrosão, queima, componentes soltos",
        "ferramentas": [
          "lupa",
          "microscópio"
        ],
        "nivel_exigido": "tecnico"
      },
      {
        "teste": "Medir tensões nos trilhos de energia e o consumo em fonte de bancada",
        "ferramentas": [
          "multímetro",
          "fonte de bancada"
        ],
        "nivel_exigido": "especializado"
      }
    ],
    "manutencao": {
      "cuidados_tecnicos": [
        "desconectar carregador e bateria antes de mexer",
        "usar proteção antiestática",
        "não aplicar calor em BGA sem equipamento adequado"
      ],
      "possiveis_solucoes": [
        "reparo em nível de componente por técnico especializado",
        "substituir a placa por modelo compatível com o part number"
      ],
      "criterios_substituicao": [
        "dano extenso por líquido",
        "falha em CI sem reparo viável",
        "custo de reparo superior ao da placa"
      ]
    },
    "compatibilidade": {
      "tipos_equipamento": [
        "notebook"
      ],
      "fabricantes_compativeis": [],
      "modelos_compativeis": [],
      "interfaces_padroes_requeridos": [],
      "restricoes": [
        "part number e revisão da placa devem coincidir com o modelo",
        "variantes com GPU dedicada ou processador soldado diferem"
      ],
      "observacoes": "Verificar o part number e o modelo exato do equipamento antes da compra.",
      "status_verificacao": "requer_verificacao_por_modelo"
    },
    "termos_sinonimos": [
      "mainboard",
      "motherboard",
      "placa principal",
      "logic board"
    ],
    "componentes_relacionados": [
      {
        "peca_id": "PEC-0013",
        "relacao": "circuito integrado de carga"
      },
      {
        "peca_id": "PEC-0012",
        "relacao": "MOSFETs de alimentação"
      },
      {
        "peca_id": "PEC-0043",
        "relacao": "chip gráfico BGA"
      },
      {
        "peca_id": "PEC-0010",
        "relacao": "firmware BIOS"
      }
    ],
    "palavras_chave": [
      "placa-mãe de notebook",
      "placa-mae de notebook",
      "placa mãe do notebook",
      "placa mae do notebook",
      "placa lógica",
      "placa logica",
      "mainboard",
      "motherboard de notebook",
      "logic board",
      "placa mãe",
      "placa mae",
      "placa-mãe notebook",
      "placa-mae notebook",
      "não liga",
      "nao liga",
      "sem vídeo",
      "sem video",
      "curto",
      "líquido derramado",
      "liquido derramado",
      "placa queimada",
      "liga e desliga",
      "motherboard",
      "placa principal",
      "não carrega",
      "nao carrega",
      "reinicia sozinho",
      "superaquece",
      "portas não funcionam",
      "portas nao funcionam"
    ],
    "referencias_relacionais": {
      "correspondencia_tipo_peca": null,
      "ids_peca": [],
      "ids_orcamento": []
    },
    "integracao_projeto": {
      "componente_afetado": "placa-mae"
    },
    "rastreabilidade": {
      "data_criacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "data_atualizacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "origem_informacoes": [
        "pesquisa_web",
        "conhecimento_tecnico_geral",
        "anexos_do_projeto"
      ],
      "classificacao_informacoes": {
        "identificacao": "inferencia_tecnica",
        "especificacoes_tecnicas": "inferencia_tecnica",
        "sintomas_e_falhas": "inferencia_tecnica",
        "diagnostico_e_manutencao": "inferencia_tecnica",
        "compatibilidade": "nao_verificada",
        "referencias_relacionais": "verificada_nos_anexos"
      },
      "fontes_referencia": [
        {
          "id": "F01",
          "titulo": "Gartner: notebooks prone to hardware failure (CIO.com, 2006)",
          "url": "https://www.cio.com/article/258978/laptop-computers-gartner-notebook-pcs-prone-to-hardware-failure.html"
        },
        {
          "id": "F02",
          "titulo": "Report: PCs Getting More Reliable — benchmark Gartner (TechNewsWorld)",
          "url": "https://technewsworld.com/?p=79558"
        },
        {
          "id": "F21",
          "titulo": "Wikipedia: Rework (electronics)",
          "url": "https://en.wikipedia.org/wiki/Rework_(electronics)"
        },
        {
          "id": "ANX01",
          "titulo": "Anexo do projeto: Anotações_para_o_Banco_de_Dados_No-SQL.pdf",
          "url": null
        }
      ],
      "nivel_confianca": "media",
      "observacoes": null
    }
  },
  {
    "peca_id": "PEC-0008",
    "nome": "Placa-mãe de desktop (motherboard)",
    "nomes_alternativos": [
      "placa mãe",
      "motherboard",
      "placa-mãe ATX",
      "mainboard desktop"
    ],
    "categoria_principal": {
      "categoria_id": "CAT-02",
      "nome": "Placa-mãe e componentes eletrônicos"
    },
    "categorias_secundarias": [],
    "descricao": "Placa que interliga processador, memória, armazenamento, placas de expansão e periféricos do computador de mesa, distribuindo energia e dados.",
    "tipo_componente": "placa_principal",
    "fabricante": null,
    "part_numbers": [],
    "especificacoes_tecnicas": {
      "tecnologia": "placa de circuito impresso com soquete de CPU, slots de memória e de expansão",
      "interfaces_conectores": [
        "soquete de CPU",
        "slots DIMM",
        "slots PCIe",
        "portas SATA e M.2 (conforme modelo)",
        "conector ATX 24 pinos",
        "conector de CPU +12 V"
      ],
      "padroes_suportados": [
        "ATX / microATX / mini-ITX (conforme modelo)"
      ],
      "atributos_especificos": {
        "observacao_especificacao": "soquete, chipset e tipo de memória variam por modelo"
      }
    },
    "sintomas_associados": [
      "não liga",
      "sem vídeo",
      "beeps na inicialização",
      "reinicia sozinho",
      "não reconhece memória ou disco",
      "portas usb inoperantes",
      "capacitores estufados"
    ],
    "falhas_comuns": [
      "falha nos circuitos de alimentação da CPU (VRM)",
      "capacitores degradados",
      "dano por descarga elétrica ou líquido"
    ],
    "causas_possiveis": [
      "envelhecimento de capacitores",
      "fonte defeituosa",
      "superaquecimento",
      "surtos elétricos"
    ],
    "diferenciacao_falhas": [
      "beeps e LEDs de diagnóstico ajudam a diferenciar memória, vídeo e CPU; fonte defeituosa pode imitar falha da placa"
    ],
    "testes_diagnosticos": [
      {
        "teste": "Isolar o problema com configuração mínima (CPU, uma memória, fonte testada)",
        "ferramentas": [
          "peças de teste"
        ],
        "nivel_exigido": "tecnico"
      },
      {
        "teste": "Inspeção visual de capacitores, soquete e conectores",
        "ferramentas": [
          "lanterna",
          "lupa"
        ],
        "nivel_exigido": "usuario"
      },
      {
        "teste": "Observar LEDs, códigos de diagnóstico e beeps conforme o manual da placa",
        "ferramentas": [
          "manual da placa"
        ],
        "nivel_exigido": "usuario"
      }
    ],
    "manutencao": {
      "cuidados_tecnicos": [
        "desligar e desconectar a fonte antes de manusear",
        "proteção antiestática",
        "não forçar encaixe de CPU ou memória"
      ],
      "possiveis_solucoes": [
        "substituir capacitores estufados (técnico, quando viável)",
        "substituir a placa por modelo compatível com CPU e memória"
      ],
      "criterios_substituicao": [
        "trilhas ou soquete danificados",
        "falha de VRM",
        "custo de reparo maior que o de reposição"
      ]
    },
    "compatibilidade": {
      "tipos_equipamento": [
        "desktop"
      ],
      "fabricantes_compativeis": [],
      "modelos_compativeis": [],
      "interfaces_padroes_requeridos": [
        "soquete de CPU",
        "DIMM",
        "PCIe"
      ],
      "restricoes": [
        "o soquete deve ser compatível com a CPU",
        "o tipo de memória (DDR4/DDR5) é definido pela placa",
        "o formato deve caber no gabinete"
      ],
      "observacoes": "Verificar o part number e o modelo exato do equipamento antes da compra.",
      "status_verificacao": "requer_verificacao_por_modelo"
    },
    "termos_sinonimos": [
      "mainboard",
      "placa principal",
      "motherboard"
    ],
    "componentes_relacionados": [
      {
        "peca_id": "PEC-0009",
        "relacao": "processador instalado no soquete"
      },
      {
        "peca_id": "PEC-0049",
        "relacao": "memória DIMM"
      },
      {
        "peca_id": "PEC-0003",
        "relacao": "fonte que alimenta a placa"
      },
      {
        "peca_id": "PEC-0005",
        "relacao": "pilha CMOS"
      }
    ],
    "palavras_chave": [
      "placa-mãe de desktop",
      "placa-mae de desktop",
      "placa mãe",
      "placa mae",
      "motherboard",
      "placa-mãe atx",
      "placa-mae atx",
      "mainboard desktop",
      "placa-mãe desktop",
      "placa-mae desktop",
      "não liga",
      "nao liga",
      "beeps",
      "sem vídeo",
      "sem video",
      "capacitor estufado",
      "soquete",
      "reinicia sozinho",
      "mainboard",
      "placa principal",
      "beeps na inicialização",
      "beeps na inicializacao",
      "não reconhece memória ou disco",
      "nao reconhece memoria ou disco",
      "portas usb inoperantes",
      "capacitores estufados"
    ],
    "referencias_relacionais": {
      "correspondencia_tipo_peca": null,
      "ids_peca": [],
      "ids_orcamento": []
    },
    "integracao_projeto": {
      "componente_afetado": "placa-mae"
    },
    "rastreabilidade": {
      "data_criacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "data_atualizacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "origem_informacoes": [
        "pesquisa_web",
        "conhecimento_tecnico_geral",
        "anexos_do_projeto"
      ],
      "classificacao_informacoes": {
        "identificacao": "inferencia_tecnica",
        "especificacoes_tecnicas": "inferencia_tecnica",
        "sintomas_e_falhas": "inferencia_tecnica",
        "diagnostico_e_manutencao": "inferencia_tecnica",
        "compatibilidade": "nao_verificada",
        "referencias_relacionais": "verificada_nos_anexos"
      },
      "fontes_referencia": [
        {
          "id": "F01",
          "titulo": "Gartner: notebooks prone to hardware failure (CIO.com, 2006)",
          "url": "https://www.cio.com/article/258978/laptop-computers-gartner-notebook-pcs-prone-to-hardware-failure.html"
        },
        {
          "id": "F02",
          "titulo": "Report: PCs Getting More Reliable — benchmark Gartner (TechNewsWorld)",
          "url": "https://technewsworld.com/?p=79558"
        },
        {
          "id": "F19",
          "titulo": "Wikipedia: Capacitor plague",
          "url": "https://en.wikipedia.org/wiki/Capacitor_plague"
        },
        {
          "id": "F20",
          "titulo": "iFixit: Motherboard has a faulty capacitor",
          "url": "https://www.ifixit.com/Wiki/Motherboard_Has_a_Faulty_Capacitor"
        },
        {
          "id": "ANX01",
          "titulo": "Anexo do projeto: Anotações_para_o_Banco_de_Dados_No-SQL.pdf",
          "url": null
        }
      ],
      "nivel_confianca": "media",
      "observacoes": null
    }
  },
  {
    "peca_id": "PEC-0009",
    "nome": "Processador (CPU) para desktop",
    "nomes_alternativos": [
      "CPU",
      "processador",
      "microprocessador",
      "chip do processador"
    ],
    "categoria_principal": {
      "categoria_id": "CAT-02",
      "nome": "Placa-mãe e componentes eletrônicos"
    },
    "categorias_secundarias": [
      {
        "categoria_id": "CAT-07",
        "nome": "Refrigeração e controle térmico"
      }
    ],
    "descricao": "Unidade central de processamento que executa as instruções do sistema; no desktop é instalada em soquete e refrigerada por cooler dedicado.",
    "tipo_componente": "processador",
    "fabricante": null,
    "part_numbers": [],
    "especificacoes_tecnicas": {
      "tecnologia": "microprocessador com encapsulamento para soquete",
      "interfaces_conectores": [
        "soquete de CPU da placa-mãe (LGA ou PGA conforme a plataforma)"
      ],
      "padroes_suportados": [],
      "atributos_especificos": {
        "observacao_especificacao": "soquete, TDP e compatibilidade de chipset variam por modelo e geração"
      }
    },
    "sintomas_associados": [
      "não liga",
      "superaquecimento",
      "reinicia sob carga",
      "sem vídeo",
      "desliga por temperatura",
      "lentidão após aquecer"
    ],
    "falhas_comuns": [
      "pinos tortos ou contatos danificados",
      "superaquecimento por refrigeração insuficiente",
      "dano elétrico"
    ],
    "causas_possiveis": [
      "refrigeração inadequada",
      "instalação incorreta no soquete",
      "pasta térmica seca",
      "falha da alimentação da placa"
    ],
    "diferenciacao_falhas": [
      "a CPU raramente é a causa primária: verificar refrigeração, pasta térmica, VRM, memória e fonte antes"
    ],
    "testes_diagnosticos": [
      {
        "teste": "Verificar a temperatura da CPU em repouso e sob carga em software de monitoramento",
        "ferramentas": [
          "software de monitoramento"
        ],
        "nivel_exigido": "usuario"
      },
      {
        "teste": "Inspecionar o soquete por pinos tortos e contatos",
        "ferramentas": [
          "lanterna",
          "lupa"
        ],
        "nivel_exigido": "tecnico"
      },
      {
        "teste": "Substituir por CPU compatível de teste, se disponível",
        "ferramentas": [
          "CPU de teste"
        ],
        "nivel_exigido": "tecnico"
      }
    ],
    "manutencao": {
      "cuidados_tecnicos": [
        "proteção antiestática; não tocar nos contatos",
        "reaplicar pasta térmica ao remover o cooler",
        "verificar se a BIOS suporta a CPU"
      ],
      "possiveis_solucoes": [
        "corrigir a refrigeração e reaplicar pasta térmica",
        "substituir por CPU compatível"
      ],
      "criterios_substituicao": [
        "falha confirmada em teste com placa e fonte bons",
        "danos físicos nos contatos"
      ]
    },
    "compatibilidade": {
      "tipos_equipamento": [
        "desktop"
      ],
      "fabricantes_compativeis": [],
      "modelos_compativeis": [],
      "interfaces_padroes_requeridos": [
        "soquete de CPU"
      ],
      "restricoes": [
        "soquete e chipset da placa devem suportar a CPU",
        "pode ser necessária atualização de BIOS"
      ],
      "observacoes": "Verificar o part number e o modelo exato do equipamento antes da compra.",
      "status_verificacao": "requer_verificacao_por_modelo"
    },
    "termos_sinonimos": [
      "microprocessador",
      "unidade central de processamento"
    ],
    "componentes_relacionados": [
      {
        "peca_id": "PEC-0008",
        "relacao": "placa-mãe onde é instalada"
      },
      {
        "peca_id": "PEC-0035",
        "relacao": "cooler que a refrigera"
      },
      {
        "peca_id": "PEC-0034",
        "relacao": "pasta térmica entre CPU e cooler"
      }
    ],
    "palavras_chave": [
      "processador",
      "cpu",
      "microprocessador",
      "chip do processador",
      "superaquecimento",
      "temperatura alta",
      "desliga por temperatura",
      "pasta térmica",
      "pasta termica",
      "soquete",
      "cpu travando",
      "unidade central de processamento",
      "não liga",
      "nao liga",
      "reinicia sob carga",
      "sem vídeo",
      "sem video",
      "lentidão após aquecer",
      "lentidao apos aquecer"
    ],
    "referencias_relacionais": {
      "correspondencia_tipo_peca": null,
      "ids_peca": [],
      "ids_orcamento": []
    },
    "integracao_projeto": {
      "componente_afetado": "processador"
    },
    "rastreabilidade": {
      "data_criacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "data_atualizacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "origem_informacoes": [
        "conhecimento_tecnico_geral",
        "anexos_do_projeto"
      ],
      "classificacao_informacoes": {
        "identificacao": "inferencia_tecnica",
        "especificacoes_tecnicas": "inferencia_tecnica",
        "sintomas_e_falhas": "inferencia_tecnica",
        "diagnostico_e_manutencao": "inferencia_tecnica",
        "compatibilidade": "nao_verificada",
        "referencias_relacionais": "verificada_nos_anexos"
      },
      "fontes_referencia": [
        {
          "id": "ANX01",
          "titulo": "Anexo do projeto: Anotações_para_o_Banco_de_Dados_No-SQL.pdf",
          "url": null
        }
      ],
      "nivel_confianca": "media",
      "observacoes": "Inferência técnica geral; sem fonte específica."
    }
  },
  {
    "peca_id": "PEC-0010",
    "nome": "Chip de BIOS/UEFI (memória flash SPI)",
    "nomes_alternativos": [
      "chip da BIOS",
      "memória BIOS",
      "flash SPI",
      "EEPROM da BIOS",
      "firmware chip"
    ],
    "categoria_principal": {
      "categoria_id": "CAT-02",
      "nome": "Placa-mãe e componentes eletrônicos"
    },
    "categorias_secundarias": [],
    "descricao": "Memória não volátil, geralmente flash SPI, que armazena o firmware (BIOS/UEFI) responsável pela inicialização do equipamento.",
    "tipo_componente": "memoria_firmware",
    "fabricante": null,
    "part_numbers": [],
    "especificacoes_tecnicas": {
      "tecnologia": "memória flash não volátil (geralmente interface SPI)",
      "interfaces_conectores": [
        "barramento SPI (conforme placa)"
      ],
      "padroes_suportados": [],
      "atributos_especificos": {
        "observacao_especificacao": "encapsulamento e capacidade variam por placa",
        "imagem_de_firmware": "deve corresponder ao modelo e à revisão da placa"
      }
    },
    "sintomas_associados": [
      "não liga após atualizar a bios",
      "tela preta sem vídeo",
      "liga e desliga",
      "loop de reinicialização",
      "senha de bios travada",
      "bios corrompida"
    ],
    "falhas_comuns": [
      "firmware corrompido",
      "falha da memória flash",
      "configuração inválida"
    ],
    "causas_possiveis": [
      "atualização de BIOS interrompida",
      "falta de energia durante a gravação",
      "desgaste da memória flash"
    ],
    "diferenciacao_falhas": [
      "parar de ligar logo após atualização de BIOS sugere firmware corrompido; sem esse histórico, investigar energia e memória"
    ],
    "testes_diagnosticos": [
      {
        "teste": "Verificar se o fabricante prevê recuperação de BIOS (combinação de teclas ou recuperação automática)",
        "ferramentas": [
          "manual do fabricante"
        ],
        "nivel_exigido": "usuario"
      },
      {
        "teste": "Ler e regravar o firmware com programador externo",
        "ferramentas": [
          "programador SPI",
          "clipe SOIC"
        ],
        "nivel_exigido": "especializado"
      }
    ],
    "manutencao": {
      "cuidados_tecnicos": [
        "usar somente firmware do modelo exato",
        "guardar backup da imagem original antes de qualquer gravação",
        "procedimento exige profissional qualificado"
      ],
      "possiveis_solucoes": [
        "regravar o firmware com programador",
        "substituir o chip programado"
      ],
      "criterios_substituicao": [
        "chip danificado fisicamente ou que não retém a gravação"
      ]
    },
    "compatibilidade": {
      "tipos_equipamento": [
        "desktop",
        "notebook"
      ],
      "fabricantes_compativeis": [],
      "modelos_compativeis": [],
      "interfaces_padroes_requeridos": [
        "SPI"
      ],
      "restricoes": [
        "a imagem de firmware deve ser do modelo e da revisão exatos",
        "algumas placas protegem ou assinam o firmware"
      ],
      "observacoes": "Verificar o part number e o modelo exato do equipamento antes da compra.",
      "status_verificacao": "requer_verificacao_por_modelo"
    },
    "termos_sinonimos": [
      "firmware",
      "UEFI",
      "EEPROM da BIOS"
    ],
    "componentes_relacionados": [
      {
        "peca_id": "PEC-0007",
        "relacao": "placa-mãe de notebook"
      },
      {
        "peca_id": "PEC-0008",
        "relacao": "placa-mãe de desktop"
      },
      {
        "peca_id": "PEC-0005",
        "relacao": "pilha CMOS"
      }
    ],
    "palavras_chave": [
      "chip de bios/uefi",
      "chip da bios",
      "memória bios",
      "memoria bios",
      "flash spi",
      "eeprom da bios",
      "firmware chip",
      "bios",
      "bios corrompida",
      "tela preta após atualizar bios",
      "tela preta apos atualizar bios",
      "flash bios",
      "uefi",
      "gravar bios",
      "bios travada",
      "firmware",
      "não liga após atualizar a bios",
      "nao liga apos atualizar a bios",
      "tela preta sem vídeo",
      "tela preta sem video",
      "liga e desliga",
      "loop de reinicialização",
      "loop de reinicializacao",
      "senha de bios travada"
    ],
    "referencias_relacionais": {
      "correspondencia_tipo_peca": null,
      "ids_peca": [],
      "ids_orcamento": []
    },
    "integracao_projeto": {
      "componente_afetado": "bios"
    },
    "rastreabilidade": {
      "data_criacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "data_atualizacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "origem_informacoes": [
        "conhecimento_tecnico_geral",
        "anexos_do_projeto"
      ],
      "classificacao_informacoes": {
        "identificacao": "inferencia_tecnica",
        "especificacoes_tecnicas": "inferencia_tecnica",
        "sintomas_e_falhas": "inferencia_tecnica",
        "diagnostico_e_manutencao": "inferencia_tecnica",
        "compatibilidade": "nao_verificada",
        "referencias_relacionais": "verificada_nos_anexos"
      },
      "fontes_referencia": [
        {
          "id": "ANX01",
          "titulo": "Anexo do projeto: Anotações_para_o_Banco_de_Dados_No-SQL.pdf",
          "url": null
        }
      ],
      "nivel_confianca": "baixa",
      "observacoes": "Procedimentos de regravação exigem equipamento específico; conteúdo é inferência técnica geral."
    }
  },
  {
    "peca_id": "PEC-0011",
    "nome": "Capacitor eletrolítico de alumínio (placa-mãe, fonte e placas)",
    "nomes_alternativos": [
      "capacitor estufado",
      "capacitor",
      "capacitor da placa-mãe",
      "capacitor eletrolítico"
    ],
    "categoria_principal": {
      "categoria_id": "CAT-02",
      "nome": "Placa-mãe e componentes eletrônicos"
    },
    "categorias_secundarias": [
      {
        "categoria_id": "CAT-01",
        "nome": "Alimentação, energia e carregamento"
      }
    ],
    "descricao": "Componente que filtra e estabiliza tensões em placas-mãe, fontes e placas de vídeo; os de eletrólito líquido podem inchar ou vazar ao falhar.",
    "tipo_componente": "componente_passivo",
    "fabricante": null,
    "part_numbers": [],
    "especificacoes_tecnicas": {
      "tecnologia": "capacitor eletrolítico de alumínio (eletrólito líquido ou polimérico)",
      "interfaces_conectores": [
        "montagem com terminais (PTH) ou em superfície, conforme a placa"
      ],
      "padroes_suportados": [],
      "atributos_especificos": {
        "sinais_visuais_de_falha": [
          "topo abaulado",
          "vazamento ou resíduo marrom",
          "capacitor inclinado"
        ],
        "observacao_especificacao": "capacitância, tensão nominal e ESR devem corresponder ao original"
      }
    },
    "sintomas_associados": [
      "capacitor estufado",
      "computador instável",
      "reinicia sozinho",
      "não liga",
      "liga só às vezes",
      "fonte sem sinal de vida"
    ],
    "falhas_comuns": [
      "abaulamento do topo",
      "vazamento de eletrólito",
      "perda de capacitância"
    ],
    "causas_possiveis": [
      "envelhecimento",
      "calor excessivo",
      "lote com eletrólito defeituoso (caso histórico documentado)"
    ],
    "diferenciacao_falhas": [
      "a inspeção visual revela abaulamento ou vazamento; falhas sem sinal visual exigem medição"
    ],
    "testes_diagnosticos": [
      {
        "teste": "Inspeção visual: topo abaulado, vazamento, inclinação",
        "ferramentas": [
          "lanterna",
          "lupa"
        ],
        "nivel_exigido": "usuario"
      },
      {
        "teste": "Medir capacitância e ESR em bancada",
        "ferramentas": [
          "medidor LCR/ESR"
        ],
        "nivel_exigido": "especializado"
      }
    ],
    "manutencao": {
      "cuidados_tecnicos": [
        "descarregar e desconectar antes de manusear; respeitar a polaridade",
        "em fontes há tensão perigosa: apenas profissional"
      ],
      "possiveis_solucoes": [
        "substituir por capacitor equivalente (capacitância, tensão, temperatura)"
      ],
      "criterios_substituicao": [
        "capacitor abaulado, com vazamento ou fora da especificação"
      ]
    },
    "compatibilidade": {
      "tipos_equipamento": [
        "desktop",
        "notebook"
      ],
      "fabricantes_compativeis": [],
      "modelos_compativeis": [],
      "interfaces_padroes_requeridos": [],
      "restricoes": [
        "manter capacitância, tensão nominal, ESR e dimensões",
        "placas de notebook costumam usar capacitores poliméricos ou SMD"
      ],
      "observacoes": "Verificar o part number e o modelo exato do equipamento antes da compra.",
      "status_verificacao": "requer_verificacao_por_modelo"
    },
    "termos_sinonimos": [
      "capacitor",
      "e-cap",
      "capacitor de alumínio"
    ],
    "componentes_relacionados": [
      {
        "peca_id": "PEC-0008",
        "relacao": "placa-mãe de desktop"
      },
      {
        "peca_id": "PEC-0003",
        "relacao": "fonte ATX"
      },
      {
        "peca_id": "PEC-0040",
        "relacao": "placa de vídeo"
      }
    ],
    "palavras_chave": [
      "capacitor eletrolítico de alumínio",
      "capacitor eletrolitico de aluminio",
      "capacitor estufado",
      "capacitor",
      "capacitor da placa-mãe",
      "capacitor da placa-mae",
      "capacitor eletrolítico",
      "capacitor eletrolitico",
      "capacitor da placa",
      "placa estufada",
      "instabilidade",
      "reinicia sozinho",
      "capacitor vazando",
      "recapar placa",
      "e-cap",
      "capacitor de alumínio",
      "capacitor de aluminio",
      "computador instável",
      "computador instavel",
      "não liga",
      "nao liga",
      "liga só às vezes",
      "liga so as vezes",
      "fonte sem sinal de vida"
    ],
    "referencias_relacionais": {
      "correspondencia_tipo_peca": null,
      "ids_peca": [],
      "ids_orcamento": []
    },
    "integracao_projeto": {
      "componente_afetado": "capacitor"
    },
    "rastreabilidade": {
      "data_criacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "data_atualizacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "origem_informacoes": [
        "pesquisa_web",
        "conhecimento_tecnico_geral",
        "anexos_do_projeto"
      ],
      "classificacao_informacoes": {
        "identificacao": "inferencia_tecnica",
        "especificacoes_tecnicas": "inferencia_tecnica",
        "sintomas_e_falhas": "fonte_externa",
        "diagnostico_e_manutencao": "inferencia_tecnica",
        "compatibilidade": "nao_verificada",
        "referencias_relacionais": "verificada_nos_anexos"
      },
      "fontes_referencia": [
        {
          "id": "F19",
          "titulo": "Wikipedia: Capacitor plague",
          "url": "https://en.wikipedia.org/wiki/Capacitor_plague"
        },
        {
          "id": "F20",
          "titulo": "iFixit: Motherboard has a faulty capacitor",
          "url": "https://www.ifixit.com/Wiki/Motherboard_Has_a_Faulty_Capacitor"
        },
        {
          "id": "ANX01",
          "titulo": "Anexo do projeto: Anotações_para_o_Banco_de_Dados_No-SQL.pdf",
          "url": null
        }
      ],
      "nivel_confianca": "media",
      "observacoes": null
    }
  },
  {
    "peca_id": "PEC-0012",
    "nome": "MOSFET de potência (circuitos de alimentação / VRM)",
    "nomes_alternativos": [
      "mosfet",
      "transistor de potência",
      "mosfet da placa-mãe",
      "chave de alimentação"
    ],
    "categoria_principal": {
      "categoria_id": "CAT-02",
      "nome": "Placa-mãe e componentes eletrônicos"
    },
    "categorias_secundarias": [
      {
        "categoria_id": "CAT-01",
        "nome": "Alimentação, energia e carregamento"
      }
    ],
    "descricao": "Transistor de potência usado em circuitos de conversão de energia da placa-mãe (ex.: alimentação da CPU) e em trechos de carga e proteção.",
    "tipo_componente": "semicondutor_potencia",
    "fabricante": null,
    "part_numbers": [],
    "especificacoes_tecnicas": {
      "tecnologia": "transistor de efeito de campo metal-óxido-semicondutor (MOSFET)",
      "interfaces_conectores": [
        "montagem em superfície (SMD) na placa"
      ],
      "padroes_suportados": [],
      "atributos_especificos": {
        "observacao_especificacao": "tipo, encapsulamento e características elétricas dependem do circuito e do modelo da placa"
      }
    },
    "sintomas_associados": [
      "não liga",
      "curto na entrada de energia",
      "aquece sem motivo",
      "desliga sob carga",
      "não carrega",
      "consumo elevado em bancada"
    ],
    "falhas_comuns": [
      "curto-circuito entre dreno e fonte",
      "aquecimento excessivo",
      "queima por sobretensão"
    ],
    "causas_possiveis": [
      "sobretensão ou carregador inadequado",
      "superaquecimento",
      "líquido derramado",
      "falha em componentes associados"
    ],
    "diferenciacao_falhas": [
      "curto no trilho de entrada de energia é comum com MOSFET em curto, mas capacitores e CIs causam o mesmo sintoma: requer medição"
    ],
    "testes_diagnosticos": [
      {
        "teste": "Medir curto/resistência nos trilhos de entrada com multímetro, com a placa desenergizada",
        "ferramentas": [
          "multímetro"
        ],
        "nivel_exigido": "especializado"
      },
      {
        "teste": "Localizar aquecimento anormal com câmera térmica em fonte de bancada com corrente limitada",
        "ferramentas": [
          "fonte de bancada",
          "câmera térmica"
        ],
        "nivel_exigido": "especializado"
      }
    ],
    "manutencao": {
      "cuidados_tecnicos": [
        "procedimento em nível de componente exige técnico especializado",
        "usar fonte de bancada com limite de corrente"
      ],
      "possiveis_solucoes": [
        "substituir o MOSFET por equivalente exato, investigando a causa-raiz antes"
      ],
      "criterios_substituicao": [
        "MOSFET em curto ou aberto confirmado"
      ]
    },
    "compatibilidade": {
      "tipos_equipamento": [
        "desktop",
        "notebook"
      ],
      "fabricantes_compativeis": [],
      "modelos_compativeis": [],
      "interfaces_padroes_requeridos": [],
      "restricoes": [
        "equivalência elétrica e encapsulamento devem corresponder ao circuito original"
      ],
      "observacoes": "Verificar o part number e o modelo exato do equipamento antes da compra.",
      "status_verificacao": "requer_verificacao_por_modelo"
    },
    "termos_sinonimos": [
      "transistor de potência",
      "FET",
      "chave eletrônica"
    ],
    "componentes_relacionados": [
      {
        "peca_id": "PEC-0007",
        "relacao": "placa-mãe de notebook"
      },
      {
        "peca_id": "PEC-0008",
        "relacao": "placa-mãe de desktop"
      },
      {
        "peca_id": "PEC-0013",
        "relacao": "CI de carga"
      }
    ],
    "palavras_chave": [
      "mosfet de potência",
      "mosfet de potencia",
      "mosfet",
      "transistor de potência",
      "transistor de potencia",
      "mosfet da placa-mãe",
      "mosfet da placa-mae",
      "chave de alimentação",
      "chave de alimentacao",
      "curto na placa",
      "não liga",
      "nao liga",
      "placa em curto",
      "queimou componente",
      "vrm",
      "transistor",
      "consumo alto",
      "fet",
      "chave eletrônica",
      "chave eletronica",
      "curto na entrada de energia",
      "aquece sem motivo",
      "desliga sob carga",
      "não carrega",
      "nao carrega",
      "consumo elevado em bancada"
    ],
    "referencias_relacionais": {
      "correspondencia_tipo_peca": null,
      "ids_peca": [],
      "ids_orcamento": []
    },
    "integracao_projeto": {
      "componente_afetado": "mosfet"
    },
    "rastreabilidade": {
      "data_criacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "data_atualizacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "origem_informacoes": [
        "conhecimento_tecnico_geral",
        "anexos_do_projeto"
      ],
      "classificacao_informacoes": {
        "identificacao": "inferencia_tecnica",
        "especificacoes_tecnicas": "inferencia_tecnica",
        "sintomas_e_falhas": "inferencia_tecnica",
        "diagnostico_e_manutencao": "inferencia_tecnica",
        "compatibilidade": "nao_verificada",
        "referencias_relacionais": "verificada_nos_anexos"
      },
      "fontes_referencia": [
        {
          "id": "ANX01",
          "titulo": "Anexo do projeto: Anotações_para_o_Banco_de_Dados_No-SQL.pdf",
          "url": null
        }
      ],
      "nivel_confianca": "baixa",
      "observacoes": "Conteúdo baseado em conhecimento técnico geral (inferência técnica); sem fonte específica."
    }
  },
  {
    "peca_id": "PEC-0013",
    "nome": "Circuito integrado de carga / gerenciamento de energia (notebook)",
    "nomes_alternativos": [
      "CI de carga",
      "IC de carga",
      "chip de carga",
      "controlador de carga",
      "PMIC"
    ],
    "categoria_principal": {
      "categoria_id": "CAT-02",
      "nome": "Placa-mãe e componentes eletrônicos"
    },
    "categorias_secundarias": [
      {
        "categoria_id": "CAT-01",
        "nome": "Alimentação, energia e carregamento"
      }
    ],
    "descricao": "Circuito integrado da placa-mãe que controla a corrente de carga da bateria e a seleção entre alimentação da tomada e da bateria.",
    "tipo_componente": "circuito_integrado",
    "fabricante": null,
    "part_numbers": [],
    "especificacoes_tecnicas": {
      "tecnologia": "circuito integrado de gerenciamento de energia e carga",
      "interfaces_conectores": [
        "montagem em superfície (SMD)"
      ],
      "padroes_suportados": [],
      "atributos_especificos": {
        "observacao_especificacao": "componente e circuito específicos de cada placa"
      }
    },
    "sintomas_associados": [
      "não carrega",
      "carregador não reconhecido",
      "só liga na tomada",
      "bateria conectada sem carregar",
      "aquecimento perto do conector de carga",
      "luz de carga não acende"
    ],
    "falhas_comuns": [
      "falha no controle de carga",
      "curto ou aquecimento do circuito"
    ],
    "causas_possiveis": [
      "sobretensão",
      "carregador incompatível",
      "líquido",
      "falha de componentes associados"
    ],
    "diferenciacao_falhas": [
      "com carregador, bateria e conector de carga bons e sem carga, o circuito de carga na placa-mãe entra na lista de suspeitos"
    ],
    "testes_diagnosticos": [
      {
        "teste": "Descartar carregador, bateria e conector de carga primeiro",
        "ferramentas": [
          "carregador de teste",
          "bateria de teste"
        ],
        "nivel_exigido": "tecnico"
      },
      {
        "teste": "Medir tensões do circuito de carga conforme esquema da placa",
        "ferramentas": [
          "multímetro",
          "esquema elétrico"
        ],
        "nivel_exigido": "especializado"
      }
    ],
    "manutencao": {
      "cuidados_tecnicos": [
        "reparo exclusivo para técnico especializado",
        "desconectar bateria e carregador antes das medições"
      ],
      "possiveis_solucoes": [
        "substituir o CI de carga",
        "substituir a placa-mãe"
      ],
      "criterios_substituicao": [
        "falha comprovada no circuito de carga sem reparo viável"
      ]
    },
    "compatibilidade": {
      "tipos_equipamento": [
        "notebook"
      ],
      "fabricantes_compativeis": [],
      "modelos_compativeis": [],
      "interfaces_padroes_requeridos": [],
      "restricoes": [
        "o CI é específico da placa; não há equivalência universal"
      ],
      "observacoes": "Verificar o part number e o modelo exato do equipamento antes da compra.",
      "status_verificacao": "requer_verificacao_por_modelo"
    },
    "termos_sinonimos": [
      "charger IC",
      "controlador de carga",
      "PMIC"
    ],
    "componentes_relacionados": [
      {
        "peca_id": "PEC-0007",
        "relacao": "placa-mãe"
      },
      {
        "peca_id": "PEC-0001",
        "relacao": "bateria"
      },
      {
        "peca_id": "PEC-0002",
        "relacao": "carregador"
      },
      {
        "peca_id": "PEC-0004",
        "relacao": "conector de carga"
      }
    ],
    "palavras_chave": [
      "circuito integrado de carga / gerenciamento de energia",
      "ci de carga",
      "ic de carga",
      "chip de carga",
      "controlador de carga",
      "pmic",
      "circuito de carga",
      "não carrega",
      "nao carrega",
      "carregador não reconhecido",
      "carregador nao reconhecido",
      "notebook não carrega",
      "notebook nao carrega",
      "placa não carrega",
      "placa nao carrega",
      "charger ic",
      "só liga na tomada",
      "so liga na tomada",
      "bateria conectada sem carregar",
      "aquecimento perto do conector de carga",
      "luz de carga não acende",
      "luz de carga nao acende"
    ],
    "referencias_relacionais": {
      "correspondencia_tipo_peca": null,
      "ids_peca": [],
      "ids_orcamento": []
    },
    "integracao_projeto": {
      "componente_afetado": "circuito de carga"
    },
    "rastreabilidade": {
      "data_criacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "data_atualizacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "origem_informacoes": [
        "pesquisa_web",
        "conhecimento_tecnico_geral",
        "anexos_do_projeto"
      ],
      "classificacao_informacoes": {
        "identificacao": "inferencia_tecnica",
        "especificacoes_tecnicas": "inferencia_tecnica",
        "sintomas_e_falhas": "inferencia_tecnica",
        "diagnostico_e_manutencao": "inferencia_tecnica",
        "compatibilidade": "nao_verificada",
        "referencias_relacionais": "verificada_nos_anexos"
      },
      "fontes_referencia": [
        {
          "id": "F03",
          "titulo": "Onsitego: white paper sobre problemas de notebooks (IndiaTV News)",
          "url": "https://www.indiatvnews.com/technology/news-82-pc-of-laptop-problems-are-hardware-related-report-693176"
        },
        {
          "id": "ANX01",
          "titulo": "Anexo do projeto: Anotações_para_o_Banco_de_Dados_No-SQL.pdf",
          "url": null
        }
      ],
      "nivel_confianca": "baixa",
      "observacoes": "Conteúdo baseado em conhecimento técnico geral (inferência técnica); sem fonte específica."
    }
  },
  {
    "peca_id": "PEC-0014",
    "nome": "Módulo Wi-Fi/Bluetooth M.2 (Key E)",
    "nomes_alternativos": [
      "placa wi-fi",
      "placa de rede sem fio",
      "adaptador wifi interno",
      "módulo wlan",
      "placa wireless"
    ],
    "categoria_principal": {
      "categoria_id": "CAT-03",
      "nome": "Portas, conectores e comunicação"
    },
    "categorias_secundarias": [
      {
        "categoria_id": "CAT-05",
        "nome": "Componentes adicionais e periféricos internos"
      }
    ],
    "descricao": "Placa interna que fornece Wi-Fi e, geralmente, Bluetooth ao equipamento, instalada em slot M.2 (ou padrão mais antigo).",
    "tipo_componente": "modulo_comunicacao",
    "fabricante": null,
    "part_numbers": [],
    "especificacoes_tecnicas": {
      "tecnologia": "módulo de comunicação sem fio (Wi-Fi/Bluetooth)",
      "interfaces_conectores": [
        "slot M.2 Key E (ou A+E)",
        "conectores de antena (cabos coaxiais finos)"
      ],
      "padroes_suportados": [
        "M.2 Key E / A+E",
        "Wi-Fi IEEE 802.11 (geração varia por módulo)"
      ],
      "dimensoes": "formato usual 2230 (22 mm x 30 mm)",
      "atributos_especificos": {
        "sinais_suportados": [
          "PCIe",
          "USB"
        ],
        "observacao_especificacao": "módulos antigos podem usar Mini PCIe; conferir o slot"
      }
    },
    "sintomas_associados": [
      "wi-fi não aparece",
      "sem redes disponíveis",
      "wi-fi cai",
      "sinal fraco",
      "bluetooth não funciona",
      "adaptador de rede ausente"
    ],
    "falhas_comuns": [
      "módulo não detectado",
      "antenas desconectadas",
      "módulo defeituoso"
    ],
    "causas_possiveis": [
      "cabos de antena soltos",
      "falha do módulo",
      "driver ausente",
      "modo avião ou bloqueio por BIOS"
    ],
    "diferenciacao_falhas": [
      "wi-fi e bluetooth ausentes juntos sugerem módulo ou slot; só um deles, ou falha após atualização, sugere driver; sinal fraco com módulo presente sugere antenas e cabos"
    ],
    "testes_diagnosticos": [
      {
        "teste": "Verificar se o adaptador é listado no gerenciador de dispositivos/BIOS e se o modo avião está ativo",
        "ferramentas": [
          "Windows",
          "BIOS"
        ],
        "nivel_exigido": "usuario"
      },
      {
        "teste": "Conferir cabos de antena e encaixe do módulo",
        "ferramentas": [
          "chave de fenda",
          "inspeção visual"
        ],
        "nivel_exigido": "tecnico"
      },
      {
        "teste": "Testar com outro módulo compatível",
        "ferramentas": [
          "módulo de teste"
        ],
        "nivel_exigido": "tecnico"
      }
    ],
    "manutencao": {
      "cuidados_tecnicos": [
        "desconectar a bateria antes de abrir (notebook)",
        "conectores de antena são frágeis",
        "alguns fabricantes restringem módulos por BIOS"
      ],
      "possiveis_solucoes": [
        "reinstalar drivers",
        "reassentar módulo e antenas",
        "substituir por módulo compatível"
      ],
      "criterios_substituicao": [
        "módulo não detectado após reassentamento e teste do slot",
        "falha confirmada com módulo de teste"
      ]
    },
    "compatibilidade": {
      "tipos_equipamento": [
        "notebook",
        "desktop"
      ],
      "fabricantes_compativeis": [],
      "modelos_compativeis": [],
      "interfaces_padroes_requeridos": [
        "M.2 Key E"
      ],
      "restricoes": [
        "slot e chave (Key) devem coincidir",
        "a BIOS de alguns fabricantes limita módulos aprovados",
        "posição dos conectores de antena varia"
      ],
      "observacoes": "Conferir o tipo de slot (M.2 ou Mini PCIe) antes da compra.",
      "status_verificacao": "requer_verificacao_por_modelo"
    },
    "termos_sinonimos": [
      "WLAN",
      "adaptador wireless",
      "placa wireless",
      "módulo de rede"
    ],
    "componentes_relacionados": [
      {
        "peca_id": "PEC-0007",
        "relacao": "placa-mãe de notebook que abriga o slot M.2"
      },
      {
        "peca_id": "PEC-0008",
        "relacao": "placa-mãe de desktop com slot M.2 Key E"
      }
    ],
    "palavras_chave": [
      "módulo wi-fi/bluetooth m.2",
      "modulo wi-fi/bluetooth m.2",
      "placa wi-fi",
      "placa de rede sem fio",
      "adaptador wifi interno",
      "módulo wlan",
      "modulo wlan",
      "placa wireless",
      "wifi",
      "wi-fi",
      "wifi não funciona",
      "wifi nao funciona",
      "placa wifi",
      "bluetooth",
      "wifi cai",
      "sem internet sem fio",
      "antena wifi",
      "m.2 wifi",
      "wlan",
      "adaptador wireless",
      "módulo de rede",
      "modulo de rede",
      "wi-fi não aparece",
      "wi-fi nao aparece",
      "sem redes disponíveis",
      "sem redes disponiveis",
      "wi-fi cai",
      "sinal fraco",
      "bluetooth não funciona",
      "bluetooth nao funciona",
      "adaptador de rede ausente"
    ],
    "referencias_relacionais": {
      "correspondencia_tipo_peca": null,
      "ids_peca": [],
      "ids_orcamento": []
    },
    "integracao_projeto": {
      "componente_afetado": "wifi"
    },
    "rastreabilidade": {
      "data_criacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "data_atualizacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "origem_informacoes": [
        "pesquisa_web",
        "conhecimento_tecnico_geral",
        "anexos_do_projeto"
      ],
      "classificacao_informacoes": {
        "identificacao": "inferencia_tecnica",
        "especificacoes_tecnicas": "fonte_externa",
        "sintomas_e_falhas": "inferencia_tecnica",
        "diagnostico_e_manutencao": "inferencia_tecnica",
        "compatibilidade": "nao_verificada",
        "referencias_relacionais": "verificada_nos_anexos"
      },
      "fontes_referencia": [
        {
          "id": "F03",
          "titulo": "Onsitego: white paper sobre problemas de notebooks (IndiaTV News)",
          "url": "https://www.indiatvnews.com/technology/news-82-pc-of-laptop-problems-are-hardware-related-report-693176"
        },
        {
          "id": "F08",
          "titulo": "Western Digital Support: M.2 form factor and keying",
          "url": "https://support.wdc.com/knowledgebase/answer.aspx?ID=15035"
        },
        {
          "id": "F09",
          "titulo": "I-PEX: What is M.2?",
          "url": "https://www.i-pex.com/library/article/what_is_m2"
        },
        {
          "id": "ANX01",
          "titulo": "Anexo do projeto: Anotações_para_o_Banco_de_Dados_No-SQL.pdf",
          "url": null
        }
      ],
      "nivel_confianca": "media",
      "observacoes": null
    }
  },
  {
    "peca_id": "PEC-0015",
    "nome": "Conector USB (porta USB) de notebook",
    "nomes_alternativos": [
      "porta usb",
      "entrada usb",
      "conector usb",
      "usb-c",
      "placa usb"
    ],
    "categoria_principal": {
      "categoria_id": "CAT-03",
      "nome": "Portas, conectores e comunicação"
    },
    "categorias_secundarias": [],
    "descricao": "Conector físico para dispositivos USB; pode ser soldado na placa-mãe ou em placa auxiliar, nos tipos A e C, conforme o modelo.",
    "tipo_componente": "conector_dados",
    "fabricante": null,
    "part_numbers": [],
    "especificacoes_tecnicas": {
      "tecnologia": "conector USB (Tipo-A e/ou Tipo-C)",
      "interfaces_conectores": [
        "USB 2.0/3.x conforme a porta",
        "USB-C (pode fornecer vídeo ou carga conforme o modelo)"
      ],
      "padroes_suportados": [
        "USB"
      ],
      "atributos_especificos": {
        "observacao_especificacao": "versão e funções (dados, vídeo, carga) variam por porta e modelo"
      }
    },
    "sintomas_associados": [
      "usb não reconhece",
      "pendrive não aparece",
      "porta usb solta",
      "porta usb não carrega",
      "dispositivo desconecta ao mexer no cabo",
      "usb-c não carrega"
    ],
    "falhas_comuns": [
      "solda trincada",
      "pinos tortos ou quebrados",
      "carcaça do conector solta"
    ],
    "causas_possiveis": [
      "esforço mecânico lateral",
      "queda",
      "desgaste por inserções",
      "superaquecimento ou curto"
    ],
    "diferenciacao_falhas": [
      "falha em todas as portas sugere driver, energia USB ou placa-mãe; falha em uma única porta com folga aponta o conector"
    ],
    "testes_diagnosticos": [
      {
        "teste": "Testar dispositivos e cabos diferentes em cada porta",
        "ferramentas": [
          "pendrive de teste"
        ],
        "nivel_exigido": "usuario"
      },
      {
        "teste": "Inspecionar a porta: folga, pinos tortos, sujeira",
        "ferramentas": [
          "lanterna"
        ],
        "nivel_exigido": "usuario"
      },
      {
        "teste": "Verificar se o controlador USB aparece no gerenciador de dispositivos",
        "ferramentas": [
          "Windows"
        ],
        "nivel_exigido": "usuario"
      }
    ],
    "manutencao": {
      "cuidados_tecnicos": [
        "não forçar encaixes",
        "soldagem apenas por técnico (portas USB-C podem ter circuitos de potência)",
        "desconectar a bateria antes de reparos"
      ],
      "possiveis_solucoes": [
        "limpar a porta",
        "ressoldar ou substituir o conector",
        "substituir a placa auxiliar, quando existir"
      ],
      "criterios_substituicao": [
        "conector solto ou com pinos danificados de forma persistente"
      ]
    },
    "compatibilidade": {
      "tipos_equipamento": [
        "notebook"
      ],
      "fabricantes_compativeis": [],
      "modelos_compativeis": [],
      "interfaces_padroes_requeridos": [],
      "restricoes": [
        "tipo (A/C), posição e formato variam por modelo",
        "porta USB-C com carga ou vídeo envolve circuitos adicionais"
      ],
      "observacoes": "Verificar o part number e o modelo exato do equipamento antes da compra.",
      "status_verificacao": "requer_verificacao_por_modelo"
    },
    "termos_sinonimos": [
      "entrada USB",
      "porta USB",
      "USB Type-C"
    ],
    "componentes_relacionados": [
      {
        "peca_id": "PEC-0007",
        "relacao": "placa-mãe"
      },
      {
        "peca_id": "PEC-0004",
        "relacao": "conector de carga (em modelos com carga USB-C o controle difere)"
      }
    ],
    "palavras_chave": [
      "conector usb",
      "porta usb",
      "entrada usb",
      "usb-c",
      "placa usb",
      "usb não funciona",
      "usb nao funciona",
      "usb solto",
      "pendrive não reconhece",
      "pendrive nao reconhece",
      "conector usb quebrado",
      "usb type-c",
      "usb não reconhece",
      "usb nao reconhece",
      "pendrive não aparece",
      "pendrive nao aparece",
      "porta usb solta",
      "porta usb não carrega",
      "porta usb nao carrega",
      "dispositivo desconecta ao mexer no cabo",
      "usb-c não carrega",
      "usb-c nao carrega"
    ],
    "referencias_relacionais": {
      "correspondencia_tipo_peca": null,
      "ids_peca": [],
      "ids_orcamento": []
    },
    "integracao_projeto": {
      "componente_afetado": "usb"
    },
    "rastreabilidade": {
      "data_criacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "data_atualizacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "origem_informacoes": [
        "conhecimento_tecnico_geral",
        "anexos_do_projeto"
      ],
      "classificacao_informacoes": {
        "identificacao": "inferencia_tecnica",
        "especificacoes_tecnicas": "inferencia_tecnica",
        "sintomas_e_falhas": "inferencia_tecnica",
        "diagnostico_e_manutencao": "inferencia_tecnica",
        "compatibilidade": "nao_verificada",
        "referencias_relacionais": "verificada_nos_anexos"
      },
      "fontes_referencia": [
        {
          "id": "ANX01",
          "titulo": "Anexo do projeto: Anotações_para_o_Banco_de_Dados_No-SQL.pdf",
          "url": null
        }
      ],
      "nivel_confianca": "media",
      "observacoes": "Conteúdo baseado em conhecimento técnico geral (inferência técnica); sem fonte específica."
    }
  },
  {
    "peca_id": "PEC-0016",
    "nome": "Conector HDMI",
    "nomes_alternativos": [
      "porta hdmi",
      "saída hdmi",
      "entrada hdmi",
      "conector de vídeo hdmi"
    ],
    "categoria_principal": {
      "categoria_id": "CAT-03",
      "nome": "Portas, conectores e comunicação"
    },
    "categorias_secundarias": [
      {
        "categoria_id": "CAT-08",
        "nome": "Vídeo e imagem"
      }
    ],
    "descricao": "Conector de saída de vídeo e áudio digital para monitores e TVs, presente em notebooks e em placas-mãe e placas de vídeo de desktops.",
    "tipo_componente": "conector_video",
    "fabricante": null,
    "part_numbers": [],
    "especificacoes_tecnicas": {
      "tecnologia": "interface de vídeo e áudio digital HDMI",
      "interfaces_conectores": [
        "conector HDMI tipo A"
      ],
      "padroes_suportados": [
        "HDMI (versão varia por equipamento)"
      ],
      "atributos_especificos": {
        "observacao_especificacao": "a versão HDMI define resolução e taxa de atualização suportadas"
      }
    },
    "sintomas_associados": [
      "sem imagem no monitor externo",
      "hdmi não detecta",
      "imagem pisca no hdmi",
      "hdmi sem áudio",
      "conector hdmi frouxo",
      "tv não reconhece"
    ],
    "falhas_comuns": [
      "pinos danificados ou solda trincada",
      "falha do circuito de saída de vídeo"
    ],
    "causas_possiveis": [
      "tração do cabo",
      "conexão a quente com dano elétrico",
      "desgaste"
    ],
    "diferenciacao_falhas": [
      "testar outro cabo e outro monitor; se outras saídas funcionam e o HDMI não, suspeitar do conector; se nenhuma saída funciona, suspeitar GPU ou placa"
    ],
    "testes_diagnosticos": [
      {
        "teste": "Testar outro cabo HDMI e outro monitor ou TV",
        "ferramentas": [
          "cabo e monitor de teste"
        ],
        "nivel_exigido": "usuario"
      },
      {
        "teste": "Verificar o modo de projeção/saída de vídeo no sistema",
        "ferramentas": [
          "Windows"
        ],
        "nivel_exigido": "usuario"
      },
      {
        "teste": "Inspecionar o conector: folga e pinos",
        "ferramentas": [
          "lanterna"
        ],
        "nivel_exigido": "tecnico"
      }
    ],
    "manutencao": {
      "cuidados_tecnicos": [
        "desligar os equipamentos antes de manusear",
        "não forçar o plugue"
      ],
      "possiveis_solucoes": [
        "substituir o cabo",
        "ressoldar ou substituir o conector",
        "reparo de circuito por técnico especializado"
      ],
      "criterios_substituicao": [
        "conector com pinos quebrados ou solto"
      ]
    },
    "compatibilidade": {
      "tipos_equipamento": [
        "notebook",
        "desktop"
      ],
      "fabricantes_compativeis": [],
      "modelos_compativeis": [],
      "interfaces_padroes_requeridos": [],
      "restricoes": [
        "posição e formato do conector variam por placa"
      ],
      "observacoes": "Verificar o part number e o modelo exato do equipamento antes da compra.",
      "status_verificacao": "requer_verificacao_por_modelo"
    },
    "termos_sinonimos": [
      "saída HDMI",
      "conector de vídeo",
      "porta de vídeo"
    ],
    "componentes_relacionados": [
      {
        "peca_id": "PEC-0007",
        "relacao": "placa-mãe de notebook"
      },
      {
        "peca_id": "PEC-0040",
        "relacao": "placa de vídeo com saídas"
      },
      {
        "peca_id": "PEC-0043",
        "relacao": "GPU do notebook"
      }
    ],
    "palavras_chave": [
      "conector hdmi",
      "porta hdmi",
      "saída hdmi",
      "saida hdmi",
      "entrada hdmi",
      "conector de vídeo hdmi",
      "conector de video hdmi",
      "hdmi",
      "sem sinal hdmi",
      "monitor externo não funciona",
      "monitor externo nao funciona",
      "tv não reconhece",
      "tv nao reconhece",
      "hdmi frouxo",
      "saída de vídeo",
      "saida de video",
      "hdmi sem imagem",
      "conector de vídeo",
      "conector de video",
      "porta de vídeo",
      "porta de video",
      "sem imagem no monitor externo",
      "hdmi não detecta",
      "hdmi nao detecta",
      "imagem pisca no hdmi",
      "hdmi sem áudio",
      "hdmi sem audio",
      "conector hdmi frouxo"
    ],
    "referencias_relacionais": {
      "correspondencia_tipo_peca": null,
      "ids_peca": [],
      "ids_orcamento": []
    },
    "integracao_projeto": {
      "componente_afetado": "hdmi"
    },
    "rastreabilidade": {
      "data_criacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "data_atualizacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "origem_informacoes": [
        "conhecimento_tecnico_geral",
        "anexos_do_projeto"
      ],
      "classificacao_informacoes": {
        "identificacao": "inferencia_tecnica",
        "especificacoes_tecnicas": "inferencia_tecnica",
        "sintomas_e_falhas": "inferencia_tecnica",
        "diagnostico_e_manutencao": "inferencia_tecnica",
        "compatibilidade": "nao_verificada",
        "referencias_relacionais": "verificada_nos_anexos"
      },
      "fontes_referencia": [
        {
          "id": "ANX01",
          "titulo": "Anexo do projeto: Anotações_para_o_Banco_de_Dados_No-SQL.pdf",
          "url": null
        }
      ],
      "nivel_confianca": "media",
      "observacoes": "Conteúdo baseado em conhecimento técnico geral (inferência técnica); sem fonte específica."
    }
  },
  {
    "peca_id": "PEC-0017",
    "nome": "Conector RJ-45 (porta Ethernet)",
    "nomes_alternativos": [
      "porta de rede",
      "entrada de rede",
      "conector rj45",
      "porta ethernet"
    ],
    "categoria_principal": {
      "categoria_id": "CAT-03",
      "nome": "Portas, conectores e comunicação"
    },
    "categorias_secundarias": [],
    "descricao": "Conector para cabo de rede (Ethernet) integrado à placa ou à placa de rede, para conexão cabeada à rede local.",
    "tipo_componente": "conector_rede",
    "fabricante": null,
    "part_numbers": [],
    "especificacoes_tecnicas": {
      "tecnologia": "conector modular 8P8C (RJ-45) com controlador Ethernet",
      "interfaces_conectores": [
        "Ethernet em par trançado"
      ],
      "padroes_suportados": [
        "Ethernet IEEE 802.3 (velocidade varia por equipamento)"
      ],
      "atributos_especificos": {}
    },
    "sintomas_associados": [
      "sem internet cabeada",
      "cabo de rede não reconhecido",
      "luzes da porta apagadas",
      "porta de rede solta",
      "velocidade baixa no cabo"
    ],
    "falhas_comuns": [
      "trava quebrada ou solta",
      "pinos danificados",
      "falha do controlador Ethernet"
    ],
    "causas_possiveis": [
      "esforço mecânico",
      "desgaste",
      "surto elétrico pelo cabo de rede"
    ],
    "diferenciacao_falhas": [
      "testar outro cabo e outra porta do switch; luzes apagadas com cabo bom sugerem conector ou controlador; sem driver sugere software"
    ],
    "testes_diagnosticos": [
      {
        "teste": "Testar outro cabo e outra porta de switch ou roteador",
        "ferramentas": [
          "cabo de teste"
        ],
        "nivel_exigido": "usuario"
      },
      {
        "teste": "Verificar o adaptador de rede no sistema e os LEDs da porta",
        "ferramentas": [
          "Windows"
        ],
        "nivel_exigido": "usuario"
      },
      {
        "teste": "Inspecionar pinos e trava do conector",
        "ferramentas": [
          "lanterna"
        ],
        "nivel_exigido": "tecnico"
      }
    ],
    "manutencao": {
      "cuidados_tecnicos": [
        "não forçar o cabo",
        "soldagem apenas por técnico"
      ],
      "possiveis_solucoes": [
        "substituir o cabo",
        "reinstalar o driver",
        "trocar o conector ou usar placa de rede/adaptador USB como contorno"
      ],
      "criterios_substituicao": [
        "conector danificado fisicamente",
        "controlador de rede sem resposta"
      ]
    },
    "compatibilidade": {
      "tipos_equipamento": [
        "notebook",
        "desktop"
      ],
      "fabricantes_compativeis": [],
      "modelos_compativeis": [],
      "interfaces_padroes_requeridos": [],
      "restricoes": [
        "integrado à placa em muitos modelos",
        "placa de rede PCIe é alternativa em desktops"
      ],
      "observacoes": "Verificar o part number e o modelo exato do equipamento antes da compra.",
      "status_verificacao": "requer_verificacao_por_modelo"
    },
    "termos_sinonimos": [
      "Ethernet",
      "porta LAN",
      "conector de rede"
    ],
    "componentes_relacionados": [
      {
        "peca_id": "PEC-0007",
        "relacao": "placa-mãe de notebook"
      },
      {
        "peca_id": "PEC-0008",
        "relacao": "placa-mãe de desktop"
      },
      {
        "peca_id": "PEC-0014",
        "relacao": "módulo Wi-Fi como conexão alternativa"
      }
    ],
    "palavras_chave": [
      "conector rj-45",
      "porta de rede",
      "entrada de rede",
      "conector rj45",
      "porta ethernet",
      "rj45",
      "ethernet",
      "sem internet cabeada",
      "cabo de rede não funciona",
      "cabo de rede nao funciona",
      "placa de rede",
      "entrada lan",
      "porta lan",
      "conector de rede",
      "cabo de rede não reconhecido",
      "cabo de rede nao reconhecido",
      "luzes da porta apagadas",
      "porta de rede solta",
      "velocidade baixa no cabo"
    ],
    "referencias_relacionais": {
      "correspondencia_tipo_peca": null,
      "ids_peca": [],
      "ids_orcamento": []
    },
    "integracao_projeto": {
      "componente_afetado": "rede"
    },
    "rastreabilidade": {
      "data_criacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "data_atualizacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "origem_informacoes": [
        "conhecimento_tecnico_geral",
        "anexos_do_projeto"
      ],
      "classificacao_informacoes": {
        "identificacao": "inferencia_tecnica",
        "especificacoes_tecnicas": "inferencia_tecnica",
        "sintomas_e_falhas": "inferencia_tecnica",
        "diagnostico_e_manutencao": "inferencia_tecnica",
        "compatibilidade": "nao_verificada",
        "referencias_relacionais": "verificada_nos_anexos"
      },
      "fontes_referencia": [
        {
          "id": "ANX01",
          "titulo": "Anexo do projeto: Anotações_para_o_Banco_de_Dados_No-SQL.pdf",
          "url": null
        }
      ],
      "nivel_confianca": "media",
      "observacoes": "Conteúdo baseado em conhecimento técnico geral (inferência técnica); sem fonte específica."
    }
  },
  {
    "peca_id": "PEC-0018",
    "nome": "Conector de áudio P2 (3,5 mm) para fone e microfone",
    "nomes_alternativos": [
      "entrada de fone",
      "jack de áudio",
      "conector de fone de ouvido",
      "saída de áudio",
      "conector combo"
    ],
    "categoria_principal": {
      "categoria_id": "CAT-03",
      "nome": "Portas, conectores e comunicação"
    },
    "categorias_secundarias": [
      {
        "categoria_id": "CAT-05",
        "nome": "Componentes adicionais e periféricos internos"
      }
    ],
    "descricao": "Conector de 3,5 mm para fones e microfones, separado ou combinado (combo), soldado na placa.",
    "tipo_componente": "conector_audio",
    "fabricante": null,
    "part_numbers": [],
    "especificacoes_tecnicas": {
      "tecnologia": "conector de áudio analógico 3,5 mm",
      "interfaces_conectores": [
        "P2 3,5 mm (TRS/TRRS)"
      ],
      "padroes_suportados": [],
      "atributos_especificos": {
        "observacao_especificacao": "conectores combo dependem do padrão de pinagem dos fones"
      }
    },
    "sintomas_associados": [
      "fone não funciona",
      "som só de um lado",
      "ruído ao mexer no plugue",
      "computador não detecta fone",
      "microfone do fone não funciona",
      "áudio chiando"
    ],
    "falhas_comuns": [
      "contatos oxidados ou desgastados",
      "solda trincada",
      "conector solto"
    ],
    "causas_possiveis": [
      "desgaste por inserções",
      "sujeira",
      "tração no cabo",
      "dano por líquido"
    ],
    "diferenciacao_falhas": [
      "testar o fone em outro aparelho; se funciona fora e não neste, suspeitar de configuração, driver ou conector"
    ],
    "testes_diagnosticos": [
      {
        "teste": "Testar o fone em outro dispositivo e outro fone neste equipamento",
        "ferramentas": [
          "fone de teste"
        ],
        "nivel_exigido": "usuario"
      },
      {
        "teste": "Conferir dispositivo de reprodução e drivers",
        "ferramentas": [
          "Windows"
        ],
        "nivel_exigido": "usuario"
      },
      {
        "teste": "Inspecionar o conector: sujeira e folga",
        "ferramentas": [
          "lanterna"
        ],
        "nivel_exigido": "tecnico"
      }
    ],
    "manutencao": {
      "cuidados_tecnicos": [
        "não usar objetos metálicos na limpeza",
        "soldagem apenas por técnico"
      ],
      "possiveis_solucoes": [
        "limpar com pouca quantidade de álcool isopropílico (equipamento desligado)",
        "reinstalar drivers",
        "substituir o conector"
      ],
      "criterios_substituicao": [
        "conector solto ou quebrado de forma persistente"
      ]
    },
    "compatibilidade": {
      "tipos_equipamento": [
        "notebook",
        "desktop"
      ],
      "fabricantes_compativeis": [],
      "modelos_compativeis": [],
      "interfaces_padroes_requeridos": [],
      "restricoes": [
        "posição e formato variam por modelo"
      ],
      "observacoes": "Verificar o part number e o modelo exato do equipamento antes da compra.",
      "status_verificacao": "requer_verificacao_por_modelo"
    },
    "termos_sinonimos": [
      "jack",
      "P2",
      "entrada de fone"
    ],
    "componentes_relacionados": [
      {
        "peca_id": "PEC-0025",
        "relacao": "alto-falantes internos"
      },
      {
        "peca_id": "PEC-0026",
        "relacao": "microfone interno"
      },
      {
        "peca_id": "PEC-0007",
        "relacao": "placa-mãe"
      }
    ],
    "palavras_chave": [
      "conector de áudio p2",
      "conector de audio p2",
      "entrada de fone",
      "jack de áudio",
      "jack de audio",
      "conector de fone de ouvido",
      "saída de áudio",
      "saida de audio",
      "conector combo",
      "fone não funciona",
      "fone nao funciona",
      "conector de fone",
      "entrada p2",
      "sem som no fone",
      "microfone do fone",
      "som chiando",
      "jack",
      "p2",
      "som só de um lado",
      "som so de um lado",
      "ruído ao mexer no plugue",
      "ruido ao mexer no plugue",
      "computador não detecta fone",
      "computador nao detecta fone",
      "microfone do fone não funciona",
      "microfone do fone nao funciona",
      "áudio chiando",
      "audio chiando"
    ],
    "referencias_relacionais": {
      "correspondencia_tipo_peca": null,
      "ids_peca": [],
      "ids_orcamento": []
    },
    "integracao_projeto": {
      "componente_afetado": "audio"
    },
    "rastreabilidade": {
      "data_criacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "data_atualizacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "origem_informacoes": [
        "conhecimento_tecnico_geral",
        "anexos_do_projeto"
      ],
      "classificacao_informacoes": {
        "identificacao": "inferencia_tecnica",
        "especificacoes_tecnicas": "inferencia_tecnica",
        "sintomas_e_falhas": "inferencia_tecnica",
        "diagnostico_e_manutencao": "inferencia_tecnica",
        "compatibilidade": "nao_verificada",
        "referencias_relacionais": "verificada_nos_anexos"
      },
      "fontes_referencia": [
        {
          "id": "ANX01",
          "titulo": "Anexo do projeto: Anotações_para_o_Banco_de_Dados_No-SQL.pdf",
          "url": null
        }
      ],
      "nivel_confianca": "media",
      "observacoes": "Conteúdo baseado em conhecimento técnico geral (inferência técnica); sem fonte específica."
    }
  },
  {
    "peca_id": "PEC-0019",
    "nome": "Dobradiças da tela de notebook (hinges)",
    "nomes_alternativos": [
      "dobradiça do notebook",
      "articulação da tela",
      "hinge",
      "charneira"
    ],
    "categoria_principal": {
      "categoria_id": "CAT-04",
      "nome": "Estrutura, carcaça e componentes mecânicos"
    },
    "categorias_secundarias": [
      {
        "categoria_id": "CAT-08",
        "nome": "Vídeo e imagem"
      }
    ],
    "descricao": "Mecanismo metálico que une a tampa da tela à base e sustenta o ângulo de abertura, fixado a suportes na carcaça.",
    "tipo_componente": "componente_mecanico",
    "fabricante": null,
    "part_numbers": [],
    "especificacoes_tecnicas": {
      "tecnologia": "articulação metálica com fixação por parafusos",
      "interfaces_conectores": [
        "fixação à carcaça e à tampa por parafusos e suportes"
      ],
      "padroes_suportados": [],
      "atributos_especificos": {
        "observacao_especificacao": "peças esquerda/direita e formato variam por modelo"
      }
    },
    "sintomas_associados": [
      "tela solta ou balançando",
      "dobradiça quebrada",
      "tela não fica na posição",
      "barulho ao abrir",
      "carcaça rachada junto à dobradiça",
      "tela não fecha direito"
    ],
    "falhas_comuns": [
      "quebra de suportes",
      "trincas na carcaça junto aos parafusos",
      "afrouxamento da articulação"
    ],
    "causas_possiveis": [
      "abrir pelo canto da tela",
      "uso intenso",
      "quedas e impactos"
    ],
    "diferenciacao_falhas": [
      "verificar se o dano é só no mecanismo ou se já atingiu carcaça e cabo de vídeo, que passa pela região da dobradiça"
    ],
    "testes_diagnosticos": [
      {
        "teste": "Abrir e fechar a tela observando folga e estalos",
        "ferramentas": [
          "inspeção visual"
        ],
        "nivel_exigido": "usuario"
      },
      {
        "teste": "Inspecionar trincas junto às fixações e parafusos soltos",
        "ferramentas": [
          "lanterna",
          "chave de fenda"
        ],
        "nivel_exigido": "tecnico"
      },
      {
        "teste": "Verificar a integridade do cabo de vídeo que passa pela dobradiça",
        "ferramentas": [
          "inspeção visual"
        ],
        "nivel_exigido": "tecnico"
      }
    ],
    "manutencao": {
      "cuidados_tecnicos": [
        "não forçar a abertura com dobradiça travada",
        "cabos passam próximo à dobradiça"
      ],
      "possiveis_solucoes": [
        "substituir o par de dobradiças e os suportes",
        "reparar fixações da carcaça quando possível"
      ],
      "criterios_substituicao": [
        "dobradiça quebrada ou frouxa que compromete a fixação da tela",
        "trincas na fixação"
      ]
    },
    "compatibilidade": {
      "tipos_equipamento": [
        "notebook"
      ],
      "fabricantes_compativeis": [],
      "modelos_compativeis": [],
      "interfaces_padroes_requeridos": [],
      "restricoes": [
        "o par esquerda/direita é específico do modelo",
        "danos na carcaça podem exigir substituição conjunta"
      ],
      "observacoes": "Verificar o part number e o modelo exato do equipamento antes da compra.",
      "status_verificacao": "requer_verificacao_por_modelo"
    },
    "termos_sinonimos": [
      "hinge",
      "charneira",
      "articulação"
    ],
    "componentes_relacionados": [
      {
        "peca_id": "PEC-0022",
        "relacao": "tampa traseira da tela"
      },
      {
        "peca_id": "PEC-0038",
        "relacao": "tela do notebook"
      },
      {
        "peca_id": "PEC-0039",
        "relacao": "cabo de vídeo que passa pela dobradiça"
      }
    ],
    "palavras_chave": [
      "dobradiças da tela de notebook",
      "dobradicas da tela de notebook",
      "dobradiça do notebook",
      "dobradica do notebook",
      "articulação da tela",
      "articulacao da tela",
      "hinge",
      "charneira",
      "dobradiça",
      "dobradica",
      "dobradiça quebrada",
      "dobradica quebrada",
      "tela solta",
      "tela balançando",
      "tela balancando",
      "tela não fecha",
      "tela nao fecha",
      "carcaça trincada",
      "carcaca trincada",
      "articulação",
      "articulacao",
      "tela solta ou balançando",
      "tela solta ou balancando",
      "tela não fica na posição",
      "tela nao fica na posicao",
      "barulho ao abrir",
      "carcaça rachada junto à dobradiça",
      "carcaca rachada junto a dobradica",
      "tela não fecha direito",
      "tela nao fecha direito"
    ],
    "referencias_relacionais": {
      "correspondencia_tipo_peca": null,
      "ids_peca": [],
      "ids_orcamento": []
    },
    "integracao_projeto": {
      "componente_afetado": "dobradica"
    },
    "rastreabilidade": {
      "data_criacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "data_atualizacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "origem_informacoes": [
        "pesquisa_web",
        "conhecimento_tecnico_geral",
        "anexos_do_projeto"
      ],
      "classificacao_informacoes": {
        "identificacao": "inferencia_tecnica",
        "especificacoes_tecnicas": "inferencia_tecnica",
        "sintomas_e_falhas": "inferencia_tecnica",
        "diagnostico_e_manutencao": "inferencia_tecnica",
        "compatibilidade": "nao_verificada",
        "referencias_relacionais": "verificada_nos_anexos"
      },
      "fontes_referencia": [
        {
          "id": "F01",
          "titulo": "Gartner: notebooks prone to hardware failure (CIO.com, 2006)",
          "url": "https://www.cio.com/article/258978/laptop-computers-gartner-notebook-pcs-prone-to-hardware-failure.html"
        },
        {
          "id": "F02",
          "titulo": "Report: PCs Getting More Reliable — benchmark Gartner (TechNewsWorld)",
          "url": "https://technewsworld.com/?p=79558"
        },
        {
          "id": "ANX01",
          "titulo": "Anexo do projeto: Anotações_para_o_Banco_de_Dados_No-SQL.pdf",
          "url": null
        }
      ],
      "nivel_confianca": "media",
      "observacoes": null
    }
  },
  {
    "peca_id": "PEC-0020",
    "nome": "Carcaça inferior (base cover) de notebook",
    "nomes_alternativos": [
      "tampa inferior",
      "base do notebook",
      "carcaça de baixo",
      "bottom case"
    ],
    "categoria_principal": {
      "categoria_id": "CAT-04",
      "nome": "Estrutura, carcaça e componentes mecânicos"
    },
    "categorias_secundarias": [],
    "descricao": "Parte inferior do chassi que protege a placa e o conjunto interno e sustenta os pés e as grades de ventilação.",
    "tipo_componente": "carcaca",
    "fabricante": null,
    "part_numbers": [],
    "especificacoes_tecnicas": {
      "tecnologia": "peça plástica ou metálica moldada com fixação por parafusos e presilhas",
      "interfaces_conectores": [
        "parafusos",
        "presilhas plásticas"
      ],
      "padroes_suportados": [],
      "atributos_especificos": {}
    },
    "sintomas_associados": [
      "carcaça trincada",
      "pés soltos",
      "base abaulada",
      "notebook balançando",
      "fixações quebradas",
      "grade de ventilação quebrada"
    ],
    "falhas_comuns": [
      "trincas e quebra de presilhas ou torres de parafuso",
      "deformação por impacto ou bateria inchada"
    ],
    "causas_possiveis": [
      "quedas",
      "pressão excessiva",
      "reaberturas repetidas",
      "bateria inchada"
    ],
    "diferenciacao_falhas": [
      "base deformada pode indicar bateria inchada (risco): verificar a bateria antes de trocar a carcaça"
    ],
    "testes_diagnosticos": [
      {
        "teste": "Inspecionar trincas, fixações e abaulamento",
        "ferramentas": [
          "inspeção visual"
        ],
        "nivel_exigido": "usuario"
      },
      {
        "teste": "Verificar se há bateria inchada sob a deformação, sem pressionar",
        "ferramentas": [
          "inspeção visual"
        ],
        "nivel_exigido": "tecnico"
      }
    ],
    "manutencao": {
      "cuidados_tecnicos": [
        "abrir com ferramentas plásticas e seguir a ordem dos parafusos",
        "desconectar a bateria antes de abrir"
      ],
      "possiveis_solucoes": [
        "substituir a carcaça",
        "recolocar pés de borracha"
      ],
      "criterios_substituicao": [
        "trincas que comprometem fixação ou ventilação",
        "deformações que afetam componentes internos"
      ]
    },
    "compatibilidade": {
      "tipos_equipamento": [
        "notebook"
      ],
      "fabricantes_compativeis": [],
      "modelos_compativeis": [],
      "interfaces_padroes_requeridos": [],
      "restricoes": [
        "peça específica do modelo (formato, parafusos, grades)"
      ],
      "observacoes": "Verificar o part number e o modelo exato do equipamento antes da compra.",
      "status_verificacao": "requer_verificacao_por_modelo"
    },
    "termos_sinonimos": [
      "bottom case",
      "tampa da base",
      "chassi inferior"
    ],
    "componentes_relacionados": [
      {
        "peca_id": "PEC-0001",
        "relacao": "bateria possivelmente causadora de deformação"
      },
      {
        "peca_id": "PEC-0032",
        "relacao": "cooler com saída de ar"
      },
      {
        "peca_id": "PEC-0033",
        "relacao": "dissipador"
      }
    ],
    "palavras_chave": [
      "carcaça inferior",
      "carcaca inferior",
      "tampa inferior",
      "base do notebook",
      "carcaça de baixo",
      "carcaca de baixo",
      "bottom case",
      "tampa de baixo",
      "pé solto",
      "pe solto",
      "carcaça quebrada",
      "carcaca quebrada",
      "base trincada",
      "tampa da base",
      "chassi inferior",
      "carcaça trincada",
      "carcaca trincada",
      "pés soltos",
      "pes soltos",
      "base abaulada",
      "notebook balançando",
      "notebook balancando",
      "fixações quebradas",
      "fixacoes quebradas",
      "grade de ventilação quebrada",
      "grade de ventilacao quebrada"
    ],
    "referencias_relacionais": {
      "correspondencia_tipo_peca": null,
      "ids_peca": [],
      "ids_orcamento": []
    },
    "integracao_projeto": {
      "componente_afetado": "carcaca"
    },
    "rastreabilidade": {
      "data_criacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "data_atualizacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "origem_informacoes": [
        "pesquisa_web",
        "conhecimento_tecnico_geral",
        "anexos_do_projeto"
      ],
      "classificacao_informacoes": {
        "identificacao": "inferencia_tecnica",
        "especificacoes_tecnicas": "inferencia_tecnica",
        "sintomas_e_falhas": "inferencia_tecnica",
        "diagnostico_e_manutencao": "inferencia_tecnica",
        "compatibilidade": "nao_verificada",
        "referencias_relacionais": "verificada_nos_anexos"
      },
      "fontes_referencia": [
        {
          "id": "F02",
          "titulo": "Report: PCs Getting More Reliable — benchmark Gartner (TechNewsWorld)",
          "url": "https://technewsworld.com/?p=79558"
        },
        {
          "id": "F15",
          "titulo": "Micro Center: Laptop battery swelling",
          "url": "https://www.microcenter.com/site/content/laptop-battery-swelling.aspx"
        },
        {
          "id": "ANX01",
          "titulo": "Anexo do projeto: Anotações_para_o_Banco_de_Dados_No-SQL.pdf",
          "url": null
        }
      ],
      "nivel_confianca": "media",
      "observacoes": null
    }
  },
  {
    "peca_id": "PEC-0021",
    "nome": "Carcaça superior com apoio de mãos (palmrest / C-cover)",
    "nomes_alternativos": [
      "palmrest",
      "carcaça do teclado",
      "apoio de mãos",
      "top case"
    ],
    "categoria_principal": {
      "categoria_id": "CAT-04",
      "nome": "Estrutura, carcaça e componentes mecânicos"
    },
    "categorias_secundarias": [
      {
        "categoria_id": "CAT-06",
        "nome": "Teclado, touchpad e controles"
      }
    ],
    "descricao": "Parte superior da base que acomoda teclado e touchpad e serve de apoio para as mãos.",
    "tipo_componente": "carcaca",
    "fabricante": null,
    "part_numbers": [],
    "especificacoes_tecnicas": {
      "tecnologia": "peça plástica ou metálica moldada",
      "interfaces_conectores": [
        "fixações ao chassi",
        "recortes para teclado e touchpad"
      ],
      "padroes_suportados": [],
      "atributos_especificos": {}
    },
    "sintomas_associados": [
      "carcaça superior trincada",
      "apoio de mãos amassado",
      "touchpad solto",
      "teclado frouxo",
      "carcaça levantada",
      "desgaste da superfície"
    ],
    "falhas_comuns": [
      "trincas",
      "deformação",
      "fixações quebradas"
    ],
    "causas_possiveis": [
      "queda",
      "pressão",
      "bateria inchada",
      "desgaste"
    ],
    "diferenciacao_falhas": [
      "carcaça levantada com touchpad elevado sugere bateria inchada antes de problema na própria carcaça"
    ],
    "testes_diagnosticos": [
      {
        "teste": "Inspecionar trincas, folgas e elevação da região do touchpad",
        "ferramentas": [
          "inspeção visual"
        ],
        "nivel_exigido": "usuario"
      },
      {
        "teste": "Verificar a bateria quanto a inchaço antes de qualquer reparo",
        "ferramentas": [
          "inspeção visual"
        ],
        "nivel_exigido": "tecnico"
      }
    ],
    "manutencao": {
      "cuidados_tecnicos": [
        "desconectar a bateria antes de abrir",
        "cabos flat do teclado e touchpad são frágeis"
      ],
      "possiveis_solucoes": [
        "substituir a carcaça superior",
        "transferir teclado e touchpad para a nova peça"
      ],
      "criterios_substituicao": [
        "trincas que comprometem a fixação de teclado ou touchpad"
      ]
    },
    "compatibilidade": {
      "tipos_equipamento": [
        "notebook"
      ],
      "fabricantes_compativeis": [],
      "modelos_compativeis": [],
      "interfaces_padroes_requeridos": [],
      "restricoes": [
        "peça específica do modelo",
        "a troca costuma exigir desmontagem quase completa"
      ],
      "observacoes": "Verificar o part number e o modelo exato do equipamento antes da compra.",
      "status_verificacao": "requer_verificacao_por_modelo"
    },
    "termos_sinonimos": [
      "top case",
      "C-cover",
      "apoio de mãos"
    ],
    "componentes_relacionados": [
      {
        "peca_id": "PEC-0028",
        "relacao": "teclado fixado na carcaça"
      },
      {
        "peca_id": "PEC-0029",
        "relacao": "touchpad na carcaça"
      },
      {
        "peca_id": "PEC-0001",
        "relacao": "bateria que pode deformar a carcaça"
      }
    ],
    "palavras_chave": [
      "carcaça superior com apoio de mãos",
      "carcaca superior com apoio de maos",
      "palmrest",
      "carcaça do teclado",
      "carcaca do teclado",
      "apoio de mãos",
      "apoio de maos",
      "top case",
      "carcaça trincada",
      "carcaca trincada",
      "touchpad solto",
      "carcaça levantada",
      "carcaca levantada",
      "c-cover",
      "carcaça superior trincada",
      "carcaca superior trincada",
      "apoio de mãos amassado",
      "apoio de maos amassado",
      "teclado frouxo",
      "desgaste da superfície",
      "desgaste da superficie"
    ],
    "referencias_relacionais": {
      "correspondencia_tipo_peca": null,
      "ids_peca": [],
      "ids_orcamento": []
    },
    "integracao_projeto": {
      "componente_afetado": "carcaca"
    },
    "rastreabilidade": {
      "data_criacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "data_atualizacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "origem_informacoes": [
        "pesquisa_web",
        "conhecimento_tecnico_geral",
        "anexos_do_projeto"
      ],
      "classificacao_informacoes": {
        "identificacao": "inferencia_tecnica",
        "especificacoes_tecnicas": "inferencia_tecnica",
        "sintomas_e_falhas": "inferencia_tecnica",
        "diagnostico_e_manutencao": "inferencia_tecnica",
        "compatibilidade": "nao_verificada",
        "referencias_relacionais": "verificada_nos_anexos"
      },
      "fontes_referencia": [
        {
          "id": "F15",
          "titulo": "Micro Center: Laptop battery swelling",
          "url": "https://www.microcenter.com/site/content/laptop-battery-swelling.aspx"
        },
        {
          "id": "F02",
          "titulo": "Report: PCs Getting More Reliable — benchmark Gartner (TechNewsWorld)",
          "url": "https://technewsworld.com/?p=79558"
        },
        {
          "id": "ANX01",
          "titulo": "Anexo do projeto: Anotações_para_o_Banco_de_Dados_No-SQL.pdf",
          "url": null
        }
      ],
      "nivel_confianca": "media",
      "observacoes": null
    }
  },
  {
    "peca_id": "PEC-0022",
    "nome": "Tampa traseira da tela (LCD back cover / A-cover)",
    "nomes_alternativos": [
      "tampa da tela",
      "carcaça da tela",
      "back cover",
      "tampa traseira do display"
    ],
    "categoria_principal": {
      "categoria_id": "CAT-04",
      "nome": "Estrutura, carcaça e componentes mecânicos"
    },
    "categorias_secundarias": [
      {
        "categoria_id": "CAT-08",
        "nome": "Vídeo e imagem"
      }
    ],
    "descricao": "Cobertura traseira da tampa da tela, que protege o painel e abriga o suporte das dobradiças e as antenas, conforme o modelo.",
    "tipo_componente": "carcaca",
    "fabricante": null,
    "part_numbers": [],
    "especificacoes_tecnicas": {
      "tecnologia": "peça plástica ou metálica moldada",
      "interfaces_conectores": [
        "fixação ao conjunto da tela e às dobradiças"
      ],
      "padroes_suportados": [],
      "atributos_especificos": {}
    },
    "sintomas_associados": [
      "tampa da tela rachada",
      "tela trincada por pressão",
      "tampa solta",
      "tampa empenada",
      "dobradiça arrancou da tampa",
      "amassado na tampa"
    ],
    "falhas_comuns": [
      "trincas e empenamento",
      "quebra das fixações da dobradiça"
    ],
    "causas_possiveis": [
      "pressão sobre a tampa fechada",
      "quedas",
      "transporte inadequado"
    ],
    "diferenciacao_falhas": [
      "amassados na tampa podem ter trincado o painel por dentro: verificar a tela antes da troca"
    ],
    "testes_diagnosticos": [
      {
        "teste": "Inspecionar tampa e painel quanto a trincas e pressão interna",
        "ferramentas": [
          "inspeção visual"
        ],
        "nivel_exigido": "usuario"
      },
      {
        "teste": "Verificar se a dobradiça continua firme e o cabo de vídeo íntegro",
        "ferramentas": [
          "inspeção visual"
        ],
        "nivel_exigido": "tecnico"
      }
    ],
    "manutencao": {
      "cuidados_tecnicos": [
        "abrir com ferramentas plásticas",
        "antenas e cabos passam pela tampa"
      ],
      "possiveis_solucoes": [
        "substituir a tampa traseira",
        "reaproveitar o painel quando íntegro"
      ],
      "criterios_substituicao": [
        "trincas que expõem o painel ou soltam dobradiças"
      ]
    },
    "compatibilidade": {
      "tipos_equipamento": [
        "notebook"
      ],
      "fabricantes_compativeis": [],
      "modelos_compativeis": [],
      "interfaces_padroes_requeridos": [],
      "restricoes": [
        "peça específica do modelo; pode incluir suportes de antena e câmera"
      ],
      "observacoes": "Verificar o part number e o modelo exato do equipamento antes da compra.",
      "status_verificacao": "requer_verificacao_por_modelo"
    },
    "termos_sinonimos": [
      "A-cover",
      "back cover",
      "tampa do display"
    ],
    "componentes_relacionados": [
      {
        "peca_id": "PEC-0019",
        "relacao": "dobradiças fixadas na tampa"
      },
      {
        "peca_id": "PEC-0038",
        "relacao": "painel da tela"
      },
      {
        "peca_id": "PEC-0024",
        "relacao": "webcam instalada na moldura"
      }
    ],
    "palavras_chave": [
      "tampa traseira da tela",
      "tampa da tela",
      "carcaça da tela",
      "carcaca da tela",
      "back cover",
      "tampa traseira do display",
      "tampa traseira",
      "tela amassada",
      "tampa rachada",
      "a-cover",
      "tampa do display",
      "tampa da tela rachada",
      "tela trincada por pressão",
      "tela trincada por pressao",
      "tampa solta",
      "tampa empenada",
      "dobradiça arrancou da tampa",
      "dobradica arrancou da tampa",
      "amassado na tampa"
    ],
    "referencias_relacionais": {
      "correspondencia_tipo_peca": null,
      "ids_peca": [],
      "ids_orcamento": []
    },
    "integracao_projeto": {
      "componente_afetado": "carcaca"
    },
    "rastreabilidade": {
      "data_criacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "data_atualizacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "origem_informacoes": [
        "pesquisa_web",
        "conhecimento_tecnico_geral",
        "anexos_do_projeto"
      ],
      "classificacao_informacoes": {
        "identificacao": "inferencia_tecnica",
        "especificacoes_tecnicas": "inferencia_tecnica",
        "sintomas_e_falhas": "inferencia_tecnica",
        "diagnostico_e_manutencao": "inferencia_tecnica",
        "compatibilidade": "nao_verificada",
        "referencias_relacionais": "verificada_nos_anexos"
      },
      "fontes_referencia": [
        {
          "id": "F02",
          "titulo": "Report: PCs Getting More Reliable — benchmark Gartner (TechNewsWorld)",
          "url": "https://technewsworld.com/?p=79558"
        },
        {
          "id": "ANX01",
          "titulo": "Anexo do projeto: Anotações_para_o_Banco_de_Dados_No-SQL.pdf",
          "url": null
        }
      ],
      "nivel_confianca": "media",
      "observacoes": null
    }
  },
  {
    "peca_id": "PEC-0023",
    "nome": "Gabinete (case) de desktop",
    "nomes_alternativos": [
      "caixa do computador",
      "gabinete",
      "case",
      "torre"
    ],
    "categoria_principal": {
      "categoria_id": "CAT-04",
      "nome": "Estrutura, carcaça e componentes mecânicos"
    },
    "categorias_secundarias": [
      {
        "categoria_id": "CAT-07",
        "nome": "Refrigeração e controle térmico"
      }
    ],
    "descricao": "Estrutura que abriga placa-mãe, fonte, discos e placas de expansão do desktop, com painel frontal, botões e ventilação.",
    "tipo_componente": "gabinete",
    "fabricante": null,
    "part_numbers": [],
    "especificacoes_tecnicas": {
      "tecnologia": "estrutura metálica/plástica com baias, painel frontal e ventilação",
      "interfaces_conectores": [
        "painel frontal (botão power, LEDs, USB, áudio)",
        "baias de 2,5\"/3,5\"",
        "slots de expansão"
      ],
      "padroes_suportados": [
        "formatos ATX / microATX / mini-ITX (conforme gabinete)"
      ],
      "atributos_especificos": {}
    },
    "sintomas_associados": [
      "botão power não funciona",
      "portas usb frontais não funcionam",
      "fiação do painel frontal solta",
      "gabinete amassado",
      "ventilação insuficiente",
      "ruído de vibração"
    ],
    "falhas_comuns": [
      "fios do painel frontal soltos",
      "botão com defeito",
      "obstrução da ventilação"
    ],
    "causas_possiveis": [
      "manuseio e transporte",
      "ligação incorreta dos fios do painel",
      "poeira nos filtros"
    ],
    "diferenciacao_falhas": [
      "se o computador não liga, testar a ligação do botão power no painel da placa-mãe antes de condenar a fonte"
    ],
    "testes_diagnosticos": [
      {
        "teste": "Conferir os conectores do painel frontal conforme o manual da placa-mãe",
        "ferramentas": [
          "manual da placa"
        ],
        "nivel_exigido": "tecnico"
      },
      {
        "teste": "Inspecionar botões, filtros de poeira e fixações",
        "ferramentas": [
          "inspeção visual"
        ],
        "nivel_exigido": "usuario"
      }
    ],
    "manutencao": {
      "cuidados_tecnicos": [
        "desligar e desconectar o cabo de força antes de abrir",
        "bordas metálicas podem causar cortes"
      ],
      "possiveis_solucoes": [
        "religar corretamente o painel frontal",
        "limpar filtros",
        "substituir o gabinete se danificado"
      ],
      "criterios_substituicao": [
        "estrutura empenada que impede a montagem",
        "painel frontal com defeito não reparável"
      ]
    },
    "compatibilidade": {
      "tipos_equipamento": [
        "desktop"
      ],
      "fabricantes_compativeis": [],
      "modelos_compativeis": [],
      "interfaces_padroes_requeridos": [],
      "restricoes": [
        "o formato da placa-mãe, o comprimento da placa de vídeo e o tipo da fonte devem caber no gabinete"
      ],
      "observacoes": "Verificar o part number e o modelo exato do equipamento antes da compra.",
      "status_verificacao": "requer_verificacao_por_modelo"
    },
    "termos_sinonimos": [
      "case",
      "torre",
      "caixa do PC"
    ],
    "componentes_relacionados": [
      {
        "peca_id": "PEC-0008",
        "relacao": "placa-mãe fixada no gabinete"
      },
      {
        "peca_id": "PEC-0003",
        "relacao": "fonte instalada no gabinete"
      },
      {
        "peca_id": "PEC-0036",
        "relacao": "ventoinhas de gabinete"
      }
    ],
    "palavras_chave": [
      "gabinete",
      "caixa do computador",
      "case",
      "torre",
      "botão power",
      "botao power",
      "usb frontal",
      "painel frontal",
      "gabinete amassado",
      "caixa do pc",
      "botão power não funciona",
      "botao power nao funciona",
      "portas usb frontais não funcionam",
      "portas usb frontais nao funcionam",
      "fiação do painel frontal solta",
      "fiacao do painel frontal solta",
      "ventilação insuficiente",
      "ventilacao insuficiente",
      "ruído de vibração",
      "ruido de vibracao"
    ],
    "referencias_relacionais": {
      "correspondencia_tipo_peca": null,
      "ids_peca": [],
      "ids_orcamento": []
    },
    "integracao_projeto": {
      "componente_afetado": "gabinete"
    },
    "rastreabilidade": {
      "data_criacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "data_atualizacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "origem_informacoes": [
        "conhecimento_tecnico_geral",
        "anexos_do_projeto"
      ],
      "classificacao_informacoes": {
        "identificacao": "inferencia_tecnica",
        "especificacoes_tecnicas": "inferencia_tecnica",
        "sintomas_e_falhas": "inferencia_tecnica",
        "diagnostico_e_manutencao": "inferencia_tecnica",
        "compatibilidade": "nao_verificada",
        "referencias_relacionais": "verificada_nos_anexos"
      },
      "fontes_referencia": [
        {
          "id": "ANX01",
          "titulo": "Anexo do projeto: Anotações_para_o_Banco_de_Dados_No-SQL.pdf",
          "url": null
        }
      ],
      "nivel_confianca": "media",
      "observacoes": "Conteúdo baseado em conhecimento técnico geral (inferência técnica); sem fonte específica."
    }
  },
  {
    "peca_id": "PEC-0024",
    "nome": "Webcam interna de notebook (módulo de câmera)",
    "nomes_alternativos": [
      "câmera do notebook",
      "módulo de câmera",
      "câmera frontal",
      "webcam"
    ],
    "categoria_principal": {
      "categoria_id": "CAT-05",
      "nome": "Componentes adicionais e periféricos internos"
    },
    "categorias_secundarias": [
      {
        "categoria_id": "CAT-03",
        "nome": "Portas, conectores e comunicação"
      }
    ],
    "descricao": "Módulo de câmera integrado à moldura da tela, usado em videochamadas e reconhecimento facial, conforme o modelo.",
    "tipo_componente": "modulo_camera",
    "fabricante": null,
    "part_numbers": [],
    "especificacoes_tecnicas": {
      "tecnologia": "módulo de câmera integrado",
      "interfaces_conectores": [
        "cabo e conector próprios (geralmente interface USB internamente, conforme modelo)"
      ],
      "padroes_suportados": [],
      "atributos_especificos": {
        "observacao_especificacao": "formato e conector variam por modelo"
      }
    },
    "sintomas_associados": [
      "câmera não funciona",
      "imagem preta",
      "câmera não detectada",
      "imagem borrada",
      "luz da câmera não acende",
      "vídeo trava em chamada"
    ],
    "falhas_comuns": [
      "módulo não detectado",
      "cabo solto",
      "lente suja ou danificada"
    ],
    "causas_possiveis": [
      "cabo desconectado após troca de tela",
      "falha do módulo",
      "driver ou bloqueio de privacidade"
    ],
    "diferenciacao_falhas": [
      "câmera ausente no gerenciador de dispositivos sugere módulo ou cabo; presente mas sem imagem sugere configuração, privacidade ou driver"
    ],
    "testes_diagnosticos": [
      {
        "teste": "Verificar se a câmera aparece no gerenciador de dispositivos e nas permissões de privacidade",
        "ferramentas": [
          "Windows"
        ],
        "nivel_exigido": "usuario"
      },
      {
        "teste": "Testar em outro aplicativo de câmera",
        "ferramentas": [
          "aplicativo de câmera"
        ],
        "nivel_exigido": "usuario"
      },
      {
        "teste": "Conferir o conector do módulo e o cabo da tela",
        "ferramentas": [
          "inspeção visual"
        ],
        "nivel_exigido": "tecnico"
      }
    ],
    "manutencao": {
      "cuidados_tecnicos": [
        "desconectar a bateria antes de abrir",
        "chave física/tecla de bloqueio da câmera existe em alguns modelos"
      ],
      "possiveis_solucoes": [
        "reinstalar drivers",
        "reassentar cabo",
        "substituir o módulo"
      ],
      "criterios_substituicao": [
        "módulo não detectado após reassentamento",
        "lente danificada"
      ]
    },
    "compatibilidade": {
      "tipos_equipamento": [
        "notebook"
      ],
      "fabricantes_compativeis": [],
      "modelos_compativeis": [],
      "interfaces_padroes_requeridos": [],
      "restricoes": [
        "peça específica do modelo (formato, conector, posição)"
      ],
      "observacoes": "Verificar o part number e o modelo exato do equipamento antes da compra.",
      "status_verificacao": "requer_verificacao_por_modelo"
    },
    "termos_sinonimos": [
      "câmera frontal",
      "módulo de câmera",
      "webcam integrada"
    ],
    "componentes_relacionados": [
      {
        "peca_id": "PEC-0022",
        "relacao": "tampa da tela que abriga o módulo"
      },
      {
        "peca_id": "PEC-0038",
        "relacao": "tela cujo cabo acompanha a câmera"
      },
      {
        "peca_id": "PEC-0014",
        "relacao": "módulo Wi-Fi com antenas na tampa"
      }
    ],
    "palavras_chave": [
      "webcam interna de notebook",
      "câmera do notebook",
      "camera do notebook",
      "módulo de câmera",
      "modulo de camera",
      "câmera frontal",
      "camera frontal",
      "webcam",
      "câmera não funciona",
      "camera nao funciona",
      "imagem preta",
      "câmera não detectada",
      "camera nao detectada",
      "câmera borrada",
      "camera borrada",
      "webcam integrada",
      "imagem borrada",
      "luz da câmera não acende",
      "luz da camera nao acende",
      "vídeo trava em chamada",
      "video trava em chamada"
    ],
    "referencias_relacionais": {
      "correspondencia_tipo_peca": null,
      "ids_peca": [],
      "ids_orcamento": []
    },
    "integracao_projeto": {
      "componente_afetado": "webcam"
    },
    "rastreabilidade": {
      "data_criacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "data_atualizacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "origem_informacoes": [
        "pesquisa_web",
        "conhecimento_tecnico_geral",
        "anexos_do_projeto"
      ],
      "classificacao_informacoes": {
        "identificacao": "inferencia_tecnica",
        "especificacoes_tecnicas": "inferencia_tecnica",
        "sintomas_e_falhas": "inferencia_tecnica",
        "diagnostico_e_manutencao": "inferencia_tecnica",
        "compatibilidade": "nao_verificada",
        "referencias_relacionais": "verificada_nos_anexos"
      },
      "fontes_referencia": [
        {
          "id": "F03",
          "titulo": "Onsitego: white paper sobre problemas de notebooks (IndiaTV News)",
          "url": "https://www.indiatvnews.com/technology/news-82-pc-of-laptop-problems-are-hardware-related-report-693176"
        },
        {
          "id": "ANX01",
          "titulo": "Anexo do projeto: Anotações_para_o_Banco_de_Dados_No-SQL.pdf",
          "url": null
        }
      ],
      "nivel_confianca": "media",
      "observacoes": null
    }
  },
  {
    "peca_id": "PEC-0025",
    "nome": "Alto-falantes internos de notebook",
    "nomes_alternativos": [
      "caixas de som do notebook",
      "falantes",
      "speakers",
      "alto-falante"
    ],
    "categoria_principal": {
      "categoria_id": "CAT-05",
      "nome": "Componentes adicionais e periféricos internos"
    },
    "categorias_secundarias": [],
    "descricao": "Par de alto-falantes que reproduz o som do notebook, ligado à placa-mãe ou à placa de áudio por cabo.",
    "tipo_componente": "audio_interno",
    "fabricante": null,
    "part_numbers": [],
    "especificacoes_tecnicas": {
      "tecnologia": "alto-falantes eletrodinâmicos miniatura",
      "interfaces_conectores": [
        "cabo de 2 fios com conector na placa-mãe"
      ],
      "padroes_suportados": [],
      "atributos_especificos": {
        "observacao_especificacao": "impedância, tamanho e posição variam por modelo"
      }
    },
    "sintomas_associados": [
      "sem som",
      "som chiando",
      "som baixo",
      "som estourado",
      "só um lado funciona",
      "ruído ao aumentar o volume"
    ],
    "falhas_comuns": [
      "bobina danificada",
      "membrana rasgada",
      "cabo solto"
    ],
    "causas_possiveis": [
      "volume excessivo prolongado",
      "umidade",
      "queda"
    ],
    "diferenciacao_falhas": [
      "som normal no fone e ausente nos alto-falantes aponta falantes, cabo ou conector; sem som em ambos aponta configuração, driver ou placa"
    ],
    "testes_diagnosticos": [
      {
        "teste": "Testar a saída com fone e verificar o dispositivo de reprodução",
        "ferramentas": [
          "fone de teste",
          "Windows"
        ],
        "nivel_exigido": "usuario"
      },
      {
        "teste": "Conferir o cabo dos falantes e o encaixe na placa",
        "ferramentas": [
          "inspeção visual"
        ],
        "nivel_exigido": "tecnico"
      }
    ],
    "manutencao": {
      "cuidados_tecnicos": [
        "desconectar a bateria antes de abrir",
        "não perfurar a membrana"
      ],
      "possiveis_solucoes": [
        "reinstalar drivers",
        "reassentar o cabo",
        "substituir o par de alto-falantes"
      ],
      "criterios_substituicao": [
        "falante rasgado ou com bobina aberta"
      ]
    },
    "compatibilidade": {
      "tipos_equipamento": [
        "notebook"
      ],
      "fabricantes_compativeis": [],
      "modelos_compativeis": [],
      "interfaces_padroes_requeridos": [],
      "restricoes": [
        "peça específica do modelo (tamanho, cabo, carcaça de apoio)"
      ],
      "observacoes": "Verificar o part number e o modelo exato do equipamento antes da compra.",
      "status_verificacao": "requer_verificacao_por_modelo"
    },
    "termos_sinonimos": [
      "speakers",
      "falantes",
      "caixas internas"
    ],
    "componentes_relacionados": [
      {
        "peca_id": "PEC-0018",
        "relacao": "saída de fone usada para testar"
      },
      {
        "peca_id": "PEC-0007",
        "relacao": "placa-mãe com amplificador e codec"
      }
    ],
    "palavras_chave": [
      "alto-falantes internos de notebook",
      "caixas de som do notebook",
      "falantes",
      "speakers",
      "alto-falante",
      "sem som",
      "som chiando",
      "caixa de som do notebook",
      "som baixo",
      "falante estourado",
      "caixas internas",
      "som estourado",
      "só um lado funciona",
      "so um lado funciona",
      "ruído ao aumentar o volume",
      "ruido ao aumentar o volume"
    ],
    "referencias_relacionais": {
      "correspondencia_tipo_peca": null,
      "ids_peca": [],
      "ids_orcamento": []
    },
    "integracao_projeto": {
      "componente_afetado": "audio"
    },
    "rastreabilidade": {
      "data_criacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "data_atualizacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "origem_informacoes": [
        "conhecimento_tecnico_geral",
        "anexos_do_projeto"
      ],
      "classificacao_informacoes": {
        "identificacao": "inferencia_tecnica",
        "especificacoes_tecnicas": "inferencia_tecnica",
        "sintomas_e_falhas": "inferencia_tecnica",
        "diagnostico_e_manutencao": "inferencia_tecnica",
        "compatibilidade": "nao_verificada",
        "referencias_relacionais": "verificada_nos_anexos"
      },
      "fontes_referencia": [
        {
          "id": "ANX01",
          "titulo": "Anexo do projeto: Anotações_para_o_Banco_de_Dados_No-SQL.pdf",
          "url": null
        }
      ],
      "nivel_confianca": "media",
      "observacoes": "Conteúdo baseado em conhecimento técnico geral (inferência técnica); sem fonte específica."
    }
  },
  {
    "peca_id": "PEC-0026",
    "nome": "Microfone interno de notebook",
    "nomes_alternativos": [
      "mic do notebook",
      "microfone embutido",
      "microfone interno",
      "captação de áudio"
    ],
    "categoria_principal": {
      "categoria_id": "CAT-05",
      "nome": "Componentes adicionais e periféricos internos"
    },
    "categorias_secundarias": [],
    "descricao": "Microfone embutido (muitas vezes no módulo da câmera ou na moldura da tela) para chamadas e gravação.",
    "tipo_componente": "audio_interno",
    "fabricante": null,
    "part_numbers": [],
    "especificacoes_tecnicas": {
      "tecnologia": "microfone miniatura (geralmente MEMS ou eletreto, conforme o modelo)",
      "interfaces_conectores": [
        "cabo e conector próprios ou integrado ao módulo da câmera"
      ],
      "padroes_suportados": [],
      "atributos_especificos": {
        "observacao_especificacao": "posição e integração variam por modelo"
      }
    },
    "sintomas_associados": [
      "microfone não funciona",
      "ninguém me ouve na chamada",
      "áudio baixo",
      "ruído no microfone",
      "microfone mudo",
      "microfone não detectado"
    ],
    "falhas_comuns": [
      "captação inexistente",
      "cabo solto",
      "orifício obstruído"
    ],
    "causas_possiveis": [
      "bloqueio por privacidade ou software",
      "cabo solto após reparo",
      "falha do módulo"
    ],
    "diferenciacao_falhas": [
      "testar permissões e dispositivo de entrada antes de suspeitar de hardware; microfone externo funcionando aponta o interno"
    ],
    "testes_diagnosticos": [
      {
        "teste": "Verificar permissões de privacidade, dispositivo de entrada e nível de volume",
        "ferramentas": [
          "Windows"
        ],
        "nivel_exigido": "usuario"
      },
      {
        "teste": "Comparar com um microfone externo ou fone com microfone",
        "ferramentas": [
          "fone com microfone"
        ],
        "nivel_exigido": "usuario"
      },
      {
        "teste": "Conferir o cabo/conector do módulo",
        "ferramentas": [
          "inspeção visual"
        ],
        "nivel_exigido": "tecnico"
      }
    ],
    "manutencao": {
      "cuidados_tecnicos": [
        "desconectar a bateria antes de abrir"
      ],
      "possiveis_solucoes": [
        "ajustar configurações",
        "reinstalar drivers",
        "substituir o módulo do microfone ou da câmera"
      ],
      "criterios_substituicao": [
        "microfone não detectado após reassentamento"
      ]
    },
    "compatibilidade": {
      "tipos_equipamento": [
        "notebook"
      ],
      "fabricantes_compativeis": [],
      "modelos_compativeis": [],
      "interfaces_padroes_requeridos": [],
      "restricoes": [
        "em muitos modelos o microfone faz parte do módulo da câmera"
      ],
      "observacoes": "Verificar o part number e o modelo exato do equipamento antes da compra.",
      "status_verificacao": "requer_verificacao_por_modelo"
    },
    "termos_sinonimos": [
      "mic interno",
      "microfone embutido",
      "captação"
    ],
    "componentes_relacionados": [
      {
        "peca_id": "PEC-0024",
        "relacao": "webcam, que pode integrar o microfone"
      },
      {
        "peca_id": "PEC-0018",
        "relacao": "conector de áudio combo"
      }
    ],
    "palavras_chave": [
      "microfone interno de notebook",
      "mic do notebook",
      "microfone embutido",
      "microfone interno",
      "captação de áudio",
      "captacao de audio",
      "microfone",
      "mic",
      "microfone não funciona",
      "microfone nao funciona",
      "não me ouvem",
      "nao me ouvem",
      "áudio da chamada",
      "audio da chamada",
      "microfone mudo",
      "mic interno",
      "captação",
      "captacao",
      "ninguém me ouve na chamada",
      "ninguem me ouve na chamada",
      "áudio baixo",
      "audio baixo",
      "ruído no microfone",
      "ruido no microfone",
      "microfone não detectado",
      "microfone nao detectado"
    ],
    "referencias_relacionais": {
      "correspondencia_tipo_peca": null,
      "ids_peca": [],
      "ids_orcamento": []
    },
    "integracao_projeto": {
      "componente_afetado": "microfone"
    },
    "rastreabilidade": {
      "data_criacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "data_atualizacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "origem_informacoes": [
        "conhecimento_tecnico_geral",
        "anexos_do_projeto"
      ],
      "classificacao_informacoes": {
        "identificacao": "inferencia_tecnica",
        "especificacoes_tecnicas": "inferencia_tecnica",
        "sintomas_e_falhas": "inferencia_tecnica",
        "diagnostico_e_manutencao": "inferencia_tecnica",
        "compatibilidade": "nao_verificada",
        "referencias_relacionais": "verificada_nos_anexos"
      },
      "fontes_referencia": [
        {
          "id": "ANX01",
          "titulo": "Anexo do projeto: Anotações_para_o_Banco_de_Dados_No-SQL.pdf",
          "url": null
        }
      ],
      "nivel_confianca": "baixa",
      "observacoes": "Conteúdo baseado em conhecimento técnico geral (inferência técnica); sem fonte específica."
    }
  },
  {
    "peca_id": "PEC-0027",
    "nome": "Unidade óptica (leitor/gravador de DVD/CD)",
    "nomes_alternativos": [
      "drive de dvd",
      "gravador de cd",
      "leitor de dvd",
      "drive óptico"
    ],
    "categoria_principal": {
      "categoria_id": "CAT-05",
      "nome": "Componentes adicionais e periféricos internos"
    },
    "categorias_secundarias": [],
    "descricao": "Unidade que lê e grava discos ópticos; em desktops de 5,25\" e em notebooks no formato slim.",
    "tipo_componente": "unidade_optica",
    "fabricante": null,
    "part_numbers": [],
    "especificacoes_tecnicas": {
      "tecnologia": "leitor/gravador óptico (CD/DVD)",
      "interfaces_conectores": [
        "SATA (dados e alimentação)"
      ],
      "padroes_suportados": [
        "SATA"
      ],
      "dimensoes": "5,25\" (desktop) ou slim (notebook, espessura varia)",
      "atributos_especificos": {}
    },
    "sintomas_associados": [
      "não lê disco",
      "bandeja não abre",
      "barulho ao girar o disco",
      "drive não aparece",
      "não grava",
      "disco preso"
    ],
    "falhas_comuns": [
      "lente suja ou desgastada",
      "motor da bandeja ou correia com defeito",
      "cabo ou porta com falha"
    ],
    "causas_possiveis": [
      "desgaste",
      "poeira",
      "discos riscados",
      "cabo solto"
    ],
    "diferenciacao_falhas": [
      "drive ausente no sistema sugere cabo, porta ou alimentação; presente mas sem ler indica lente ou mecanismo"
    ],
    "testes_diagnosticos": [
      {
        "teste": "Verificar se a unidade é detectada na BIOS e no sistema",
        "ferramentas": [
          "BIOS",
          "Windows"
        ],
        "nivel_exigido": "usuario"
      },
      {
        "teste": "Testar com discos diferentes e verificar o cabo SATA (desktop)",
        "ferramentas": [
          "discos de teste"
        ],
        "nivel_exigido": "tecnico"
      }
    ],
    "manutencao": {
      "cuidados_tecnicos": [
        "não abrir a unidade com laser energizado",
        "desligar o equipamento antes de trocar"
      ],
      "possiveis_solucoes": [
        "limpeza externa",
        "substituir a unidade por modelo compatível"
      ],
      "criterios_substituicao": [
        "unidade que não lê nem grava mesmo após limpeza e troca de cabo"
      ]
    },
    "compatibilidade": {
      "tipos_equipamento": [
        "desktop",
        "notebook"
      ],
      "fabricantes_compativeis": [],
      "modelos_compativeis": [],
      "interfaces_padroes_requeridos": [
        "SATA"
      ],
      "restricoes": [
        "notebook: espessura, conector e moldura variam",
        "desktop: baia de 5,25\""
      ],
      "observacoes": "Verificar o part number e o modelo exato do equipamento antes da compra.",
      "status_verificacao": "requer_verificacao_por_modelo"
    },
    "termos_sinonimos": [
      "drive óptico",
      "DVD-RW",
      "leitor de disco"
    ],
    "componentes_relacionados": [
      {
        "peca_id": "PEC-0050",
        "relacao": "cabo SATA de dados"
      },
      {
        "peca_id": "PEC-0003",
        "relacao": "fonte que alimenta a unidade"
      },
      {
        "peca_id": "PEC-0008",
        "relacao": "placa-mãe com porta SATA"
      }
    ],
    "palavras_chave": [
      "unidade óptica",
      "unidade optica",
      "drive de dvd",
      "gravador de cd",
      "leitor de dvd",
      "drive óptico",
      "drive optico",
      "leitor de cd",
      "gravador de dvd",
      "não lê disco",
      "nao le disco",
      "bandeja não abre",
      "bandeja nao abre",
      "dvd-rw",
      "leitor de disco",
      "barulho ao girar o disco",
      "drive não aparece",
      "drive nao aparece",
      "não grava",
      "nao grava",
      "disco preso"
    ],
    "referencias_relacionais": {
      "correspondencia_tipo_peca": null,
      "ids_peca": [],
      "ids_orcamento": []
    },
    "integracao_projeto": {
      "componente_afetado": "drive dvd"
    },
    "rastreabilidade": {
      "data_criacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "data_atualizacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "origem_informacoes": [
        "conhecimento_tecnico_geral",
        "anexos_do_projeto"
      ],
      "classificacao_informacoes": {
        "identificacao": "inferencia_tecnica",
        "especificacoes_tecnicas": "inferencia_tecnica",
        "sintomas_e_falhas": "inferencia_tecnica",
        "diagnostico_e_manutencao": "inferencia_tecnica",
        "compatibilidade": "nao_verificada",
        "referencias_relacionais": "verificada_nos_anexos"
      },
      "fontes_referencia": [
        {
          "id": "ANX01",
          "titulo": "Anexo do projeto: Anotações_para_o_Banco_de_Dados_No-SQL.pdf",
          "url": null
        }
      ],
      "nivel_confianca": "baixa",
      "observacoes": "Conteúdo baseado em conhecimento técnico geral (inferência técnica); sem fonte específica."
    }
  },
  {
    "peca_id": "PEC-0028",
    "nome": "Teclado de notebook",
    "nomes_alternativos": [
      "teclado do laptop",
      "teclado interno",
      "keyboard",
      "teclado do notebook"
    ],
    "categoria_principal": {
      "categoria_id": "CAT-06",
      "nome": "Teclado, touchpad e controles"
    },
    "categorias_secundarias": [],
    "descricao": "Teclado integrado ao notebook; geralmente conectado à placa-mãe por cabo flat e fixado ao conjunto da carcaça superior.",
    "tipo_componente": "teclado",
    "fabricante": null,
    "part_numbers": [],
    "especificacoes_tecnicas": {
      "tecnologia": "teclado integrado de teclas tipo tesoura ou membrana (conforme o modelo)",
      "interfaces_conectores": [
        "cabo flat (FFC) para a placa-mãe (conforme o modelo)"
      ],
      "padroes_suportados": [
        "layout ABNT2, US etc., conforme o modelo"
      ],
      "atributos_especificos": {
        "observacao_especificacao": "layout e formato do conector variam por modelo"
      }
    },
    "sintomas_associados": [
      "teclas não funcionam",
      "tecla repetindo",
      "tecla solta",
      "líquido derramado no teclado",
      "teclado digita sozinho",
      "letras trocadas"
    ],
    "falhas_comuns": [
      "teclas sem resposta",
      "contatos oxidados por líquido",
      "mecanismo ou keycap quebrado"
    ],
    "causas_possiveis": [
      "líquido derramado",
      "desgaste",
      "sujeira",
      "quedas"
    ],
    "diferenciacao_falhas": [
      "teclado externo funcionando indica problema interno; teclas específicas mortas sugerem teclado ou cabo flat; teclado inteiro inoperante sugere cabo flat, conector ou placa"
    ],
    "testes_diagnosticos": [
      {
        "teste": "Testar com teclado USB externo para separar defeito interno de software",
        "ferramentas": [
          "teclado USB"
        ],
        "nivel_exigido": "usuario"
      },
      {
        "teste": "Testar teclas em software de teste de teclado",
        "ferramentas": [
          "software de teste de teclado"
        ],
        "nivel_exigido": "usuario"
      },
      {
        "teste": "Verificar o encaixe do cabo flat",
        "ferramentas": [
          "lupa"
        ],
        "nivel_exigido": "tecnico"
      }
    ],
    "manutencao": {
      "cuidados_tecnicos": [
        "desconectar a bateria antes de abrir",
        "em caso de líquido, desligar imediatamente e não ligar até avaliação"
      ],
      "possiveis_solucoes": [
        "limpeza dos contatos",
        "substituir o teclado",
        "reposicionar ou trocar o cabo flat"
      ],
      "criterios_substituicao": [
        "múltiplas teclas inoperantes após líquido",
        "mecanismo danificado sem reposição individual"
      ]
    },
    "compatibilidade": {
      "tipos_equipamento": [
        "notebook"
      ],
      "fabricantes_compativeis": [],
      "modelos_compativeis": [],
      "interfaces_padroes_requeridos": [],
      "restricoes": [
        "layout e formato são específicos do modelo",
        "em muitos modelos o teclado é integrado à carcaça superior"
      ],
      "observacoes": "Verificar o part number e o modelo exato do equipamento antes da compra.",
      "status_verificacao": "requer_verificacao_por_modelo"
    },
    "termos_sinonimos": [
      "keyboard",
      "teclado interno",
      "teclado do laptop"
    ],
    "componentes_relacionados": [
      {
        "peca_id": "PEC-0030",
        "relacao": "cabo flat que liga o teclado"
      },
      {
        "peca_id": "PEC-0021",
        "relacao": "carcaça superior onde é fixado"
      },
      {
        "peca_id": "PEC-0029",
        "relacao": "touchpad vizinho"
      }
    ],
    "palavras_chave": [
      "teclado de notebook",
      "teclado do laptop",
      "teclado interno",
      "keyboard",
      "teclado do notebook",
      "teclado",
      "teclado notebook",
      "teclas não funcionam",
      "teclas nao funcionam",
      "tecla repetindo",
      "tecla solta",
      "líquido no teclado",
      "liquido no teclado",
      "teclado digitando sozinho",
      "teclado derramou",
      "líquido derramado no teclado",
      "liquido derramado no teclado",
      "teclado digita sozinho",
      "letras trocadas"
    ],
    "referencias_relacionais": {
      "correspondencia_tipo_peca": "Teclado",
      "ids_peca": [],
      "ids_orcamento": []
    },
    "integracao_projeto": {
      "componente_afetado": "teclado"
    },
    "rastreabilidade": {
      "data_criacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "data_atualizacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "origem_informacoes": [
        "pesquisa_web",
        "conhecimento_tecnico_geral",
        "anexos_do_projeto"
      ],
      "classificacao_informacoes": {
        "identificacao": "inferencia_tecnica",
        "especificacoes_tecnicas": "inferencia_tecnica",
        "sintomas_e_falhas": "inferencia_tecnica",
        "diagnostico_e_manutencao": "inferencia_tecnica",
        "compatibilidade": "nao_verificada",
        "referencias_relacionais": "verificada_nos_anexos"
      },
      "fontes_referencia": [
        {
          "id": "F01",
          "titulo": "Gartner: notebooks prone to hardware failure (CIO.com, 2006)",
          "url": "https://www.cio.com/article/258978/laptop-computers-gartner-notebook-pcs-prone-to-hardware-failure.html"
        },
        {
          "id": "F02",
          "titulo": "Report: PCs Getting More Reliable — benchmark Gartner (TechNewsWorld)",
          "url": "https://technewsworld.com/?p=79558"
        },
        {
          "id": "F03",
          "titulo": "Onsitego: white paper sobre problemas de notebooks (IndiaTV News)",
          "url": "https://www.indiatvnews.com/technology/news-82-pc-of-laptop-problems-are-hardware-related-report-693176"
        },
        {
          "id": "F04",
          "titulo": "Dynabook / J. Gold Associates: Old Laptops Can Put Business at Risk",
          "url": "https://us.dynabook.com/content/pc/b2c/downloads/tech-brief-pdfs/Old-Laptops-Can-Put-Business-at-Risk.pdf"
        },
        {
          "id": "ANX01",
          "titulo": "Anexo do projeto: Anotações_para_o_Banco_de_Dados_No-SQL.pdf",
          "url": null
        }
      ],
      "nivel_confianca": "media",
      "observacoes": null
    }
  },
  {
    "peca_id": "PEC-0029",
    "nome": "Touchpad (módulo) de notebook",
    "nomes_alternativos": [
      "mouse do notebook",
      "trackpad",
      "painel de toque",
      "touchpad"
    ],
    "categoria_principal": {
      "categoria_id": "CAT-06",
      "nome": "Teclado, touchpad e controles"
    },
    "categorias_secundarias": [],
    "descricao": "Dispositivo apontador integrado ao notebook, com sensor de toque e botões, conectado à placa-mãe por cabo flat.",
    "tipo_componente": "touchpad",
    "fabricante": null,
    "part_numbers": [],
    "especificacoes_tecnicas": {
      "tecnologia": "sensor capacitivo de toque",
      "interfaces_conectores": [
        "cabo flat (FFC) para a placa-mãe (conforme o modelo)"
      ],
      "padroes_suportados": [],
      "atributos_especificos": {
        "observacao_especificacao": "formato do módulo e do conector variam por modelo"
      }
    },
    "sintomas_associados": [
      "touchpad não funciona",
      "cursor pulando",
      "clique não funciona",
      "touchpad levantado",
      "gestos não funcionam",
      "touchpad desativado"
    ],
    "falhas_comuns": [
      "sensor sem resposta",
      "botões ou clique mecânico defeituosos",
      "cabo flat solto"
    ],
    "causas_possiveis": [
      "líquido",
      "bateria inchada empurrando o módulo",
      "desgaste",
      "driver ou configuração"
    ],
    "diferenciacao_falhas": [
      "touchpad desativado por tecla de função ou configuração é comum; mouse externo funcionando isola o problema; touchpad levantado sugere bateria inchada"
    ],
    "testes_diagnosticos": [
      {
        "teste": "Verificar se o touchpad não está desativado (tecla de função ou configuração)",
        "ferramentas": [
          "Windows"
        ],
        "nivel_exigido": "usuario"
      },
      {
        "teste": "Testar com mouse externo para separar hardware de software",
        "ferramentas": [
          "mouse USB"
        ],
        "nivel_exigido": "usuario"
      },
      {
        "teste": "Inspecionar o cabo flat e verificar elevação do módulo (possível bateria inchada)",
        "ferramentas": [
          "inspeção visual"
        ],
        "nivel_exigido": "tecnico"
      }
    ],
    "manutencao": {
      "cuidados_tecnicos": [
        "desconectar a bateria antes de abrir",
        "bateria inchada: seguir cuidados de segurança"
      ],
      "possiveis_solucoes": [
        "reinstalar driver",
        "reassentar o cabo flat",
        "substituir o módulo"
      ],
      "criterios_substituicao": [
        "sensor sem resposta com cabo e driver verificados"
      ]
    },
    "compatibilidade": {
      "tipos_equipamento": [
        "notebook"
      ],
      "fabricantes_compativeis": [],
      "modelos_compativeis": [],
      "interfaces_padroes_requeridos": [],
      "restricoes": [
        "peça específica do modelo (formato, conector, botões)"
      ],
      "observacoes": "Verificar o part number e o modelo exato do equipamento antes da compra.",
      "status_verificacao": "requer_verificacao_por_modelo"
    },
    "termos_sinonimos": [
      "trackpad",
      "painel de toque",
      "mouse touchpad"
    ],
    "componentes_relacionados": [
      {
        "peca_id": "PEC-0030",
        "relacao": "cabo flat que liga o touchpad"
      },
      {
        "peca_id": "PEC-0021",
        "relacao": "carcaça onde é fixado"
      },
      {
        "peca_id": "PEC-0001",
        "relacao": "bateria que pode empurrar o módulo"
      }
    ],
    "palavras_chave": [
      "touchpad",
      "mouse do notebook",
      "trackpad",
      "painel de toque",
      "cursor pulando",
      "clique não funciona",
      "clique nao funciona",
      "touchpad não funciona",
      "touchpad nao funciona",
      "gestos",
      "mouse touchpad",
      "touchpad levantado",
      "gestos não funcionam",
      "gestos nao funcionam",
      "touchpad desativado"
    ],
    "referencias_relacionais": {
      "correspondencia_tipo_peca": null,
      "ids_peca": [],
      "ids_orcamento": []
    },
    "integracao_projeto": {
      "componente_afetado": "touchpad"
    },
    "rastreabilidade": {
      "data_criacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "data_atualizacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "origem_informacoes": [
        "pesquisa_web",
        "conhecimento_tecnico_geral",
        "anexos_do_projeto"
      ],
      "classificacao_informacoes": {
        "identificacao": "inferencia_tecnica",
        "especificacoes_tecnicas": "inferencia_tecnica",
        "sintomas_e_falhas": "inferencia_tecnica",
        "diagnostico_e_manutencao": "inferencia_tecnica",
        "compatibilidade": "nao_verificada",
        "referencias_relacionais": "verificada_nos_anexos"
      },
      "fontes_referencia": [
        {
          "id": "F03",
          "titulo": "Onsitego: white paper sobre problemas de notebooks (IndiaTV News)",
          "url": "https://www.indiatvnews.com/technology/news-82-pc-of-laptop-problems-are-hardware-related-report-693176"
        },
        {
          "id": "ANX01",
          "titulo": "Anexo do projeto: Anotações_para_o_Banco_de_Dados_No-SQL.pdf",
          "url": null
        }
      ],
      "nivel_confianca": "media",
      "observacoes": null
    }
  },
  {
    "peca_id": "PEC-0030",
    "nome": "Cabo flat (FFC) do teclado e do touchpad",
    "nomes_alternativos": [
      "flat do teclado",
      "cabo flat",
      "fita do teclado",
      "FFC"
    ],
    "categoria_principal": {
      "categoria_id": "CAT-06",
      "nome": "Teclado, touchpad e controles"
    },
    "categorias_secundarias": [
      {
        "categoria_id": "CAT-03",
        "nome": "Portas, conectores e comunicação"
      }
    ],
    "descricao": "Cabo plano flexível que conecta teclado ou touchpad à placa-mãe, preso por conectores com trava.",
    "tipo_componente": "cabo_flat",
    "fabricante": null,
    "part_numbers": [],
    "especificacoes_tecnicas": {
      "tecnologia": "cabo plano flexível (FFC/FPC)",
      "interfaces_conectores": [
        "conectores ZIF com trava na placa e no periférico"
      ],
      "padroes_suportados": [],
      "atributos_especificos": {
        "observacao_especificacao": "número de vias, passo e comprimento variam por modelo"
      }
    },
    "sintomas_associados": [
      "teclado não funciona",
      "touchpad não funciona",
      "teclas aleatórias não funcionam",
      "teclado parou depois de abrir o notebook",
      "falha intermitente ao mexer",
      "touchpad e teclado não respondem"
    ],
    "falhas_comuns": [
      "cabo mal encaixado",
      "trilhas rompidas",
      "ponta de contato danificada"
    ],
    "causas_possiveis": [
      "dobras e desgaste",
      "manuseio na desmontagem",
      "oxidação por líquido"
    ],
    "diferenciacao_falhas": [
      "teclado ou touchpad que parou de funcionar logo após desmontagem sugere cabo mal encaixado; falha total simultânea sugere cabo ou conector"
    ],
    "testes_diagnosticos": [
      {
        "teste": "Reassentar o cabo e fechar a trava do conector (equipamento desligado, sem bateria)",
        "ferramentas": [
          "ferramenta plástica"
        ],
        "nivel_exigido": "tecnico"
      },
      {
        "teste": "Inspecionar as pontas de contato e o conector da placa",
        "ferramentas": [
          "lupa"
        ],
        "nivel_exigido": "tecnico"
      }
    ],
    "manutencao": {
      "cuidados_tecnicos": [
        "desconectar a bateria antes",
        "abrir a trava do conector sem forçar",
        "não dobrar o cabo em ângulos agudos"
      ],
      "possiveis_solucoes": [
        "reassentar",
        "substituir o cabo flat"
      ],
      "criterios_substituicao": [
        "trilhas rompidas ou contatos danificados"
      ]
    },
    "compatibilidade": {
      "tipos_equipamento": [
        "notebook"
      ],
      "fabricantes_compativeis": [],
      "modelos_compativeis": [],
      "interfaces_padroes_requeridos": [],
      "restricoes": [
        "peça específica do modelo (vias, passo, comprimento)"
      ],
      "observacoes": "Verificar o part number e o modelo exato do equipamento antes da compra.",
      "status_verificacao": "requer_verificacao_por_modelo"
    },
    "termos_sinonimos": [
      "FFC",
      "cabo plano flexível",
      "fita flat"
    ],
    "componentes_relacionados": [
      {
        "peca_id": "PEC-0028",
        "relacao": "teclado"
      },
      {
        "peca_id": "PEC-0029",
        "relacao": "touchpad"
      },
      {
        "peca_id": "PEC-0007",
        "relacao": "placa-mãe com o conector"
      }
    ],
    "palavras_chave": [
      "cabo flat",
      "flat do teclado",
      "fita do teclado",
      "ffc",
      "teclado parou",
      "touchpad parou",
      "cabo do teclado",
      "cabo plano flexível",
      "cabo plano flexivel",
      "fita flat",
      "teclado não funciona",
      "teclado nao funciona",
      "touchpad não funciona",
      "touchpad nao funciona",
      "teclas aleatórias não funcionam",
      "teclas aleatorias nao funcionam",
      "teclado parou depois de abrir o notebook",
      "falha intermitente ao mexer",
      "touchpad e teclado não respondem",
      "touchpad e teclado nao respondem"
    ],
    "referencias_relacionais": {
      "correspondencia_tipo_peca": "Cabo flat",
      "ids_peca": [],
      "ids_orcamento": []
    },
    "integracao_projeto": {
      "componente_afetado": "cabo flat"
    },
    "rastreabilidade": {
      "data_criacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "data_atualizacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "origem_informacoes": [
        "conhecimento_tecnico_geral",
        "anexos_do_projeto"
      ],
      "classificacao_informacoes": {
        "identificacao": "inferencia_tecnica",
        "especificacoes_tecnicas": "inferencia_tecnica",
        "sintomas_e_falhas": "inferencia_tecnica",
        "diagnostico_e_manutencao": "inferencia_tecnica",
        "compatibilidade": "nao_verificada",
        "referencias_relacionais": "inferencia_tecnica"
      },
      "fontes_referencia": [
        {
          "id": "ANX01",
          "titulo": "Anexo do projeto: Anotações_para_o_Banco_de_Dados_No-SQL.pdf",
          "url": null
        }
      ],
      "nivel_confianca": "baixa",
      "observacoes": "Conteúdo baseado em conhecimento técnico geral (inferência técnica); sem fonte específica."
    }
  },
  {
    "peca_id": "PEC-0031",
    "nome": "Placa do botão liga/desliga (power button board)",
    "nomes_alternativos": [
      "botão power",
      "placa do botão de energia",
      "botão liga/desliga",
      "power button"
    ],
    "categoria_principal": {
      "categoria_id": "CAT-06",
      "nome": "Teclado, touchpad e controles"
    },
    "categorias_secundarias": [
      {
        "categoria_id": "CAT-01",
        "nome": "Alimentação, energia e carregamento"
      }
    ],
    "descricao": "Botão de energia do notebook; em alguns modelos é uma pequena placa com cabo, em outros faz parte da carcaça ou da placa-mãe.",
    "tipo_componente": "controle_energia",
    "fabricante": null,
    "part_numbers": [],
    "especificacoes_tecnicas": {
      "tecnologia": "botão tátil em placa auxiliar com cabo (conforme o modelo)",
      "interfaces_conectores": [
        "cabo flat ou cabo de poucos fios para a placa-mãe"
      ],
      "padroes_suportados": [],
      "atributos_especificos": {
        "observacao_especificacao": "em muitos modelos o botão é integrado a outra peça"
      }
    },
    "sintomas_associados": [
      "não liga ao apertar o botão",
      "botão afundado ou preso",
      "liga só às vezes",
      "liga sozinho",
      "botão solto",
      "luz do botão não acende"
    ],
    "falhas_comuns": [
      "botão sem retorno ou sem contato",
      "cabo solto",
      "placa auxiliar danificada"
    ],
    "causas_possiveis": [
      "desgaste",
      "líquido",
      "cabo desconectado após reparo"
    ],
    "diferenciacao_falhas": [
      "se o notebook não dá sinal de vida, testar carregador, bateria e conector antes de suspeitar do botão"
    ],
    "testes_diagnosticos": [
      {
        "teste": "Descartar energia (carregador, bateria) e verificar resposta do botão ao toque",
        "ferramentas": [
          "carregador de teste"
        ],
        "nivel_exigido": "usuario"
      },
      {
        "teste": "Inspecionar a placa do botão, o cabo e o conector",
        "ferramentas": [
          "lupa"
        ],
        "nivel_exigido": "tecnico"
      },
      {
        "teste": "Testar continuidade do botão com multímetro",
        "ferramentas": [
          "multímetro"
        ],
        "nivel_exigido": "tecnico"
      }
    ],
    "manutencao": {
      "cuidados_tecnicos": [
        "desconectar a bateria antes de abrir"
      ],
      "possiveis_solucoes": [
        "reassentar o cabo",
        "substituir a placa ou o conjunto do botão"
      ],
      "criterios_substituicao": [
        "botão sem contato confirmado em teste"
      ]
    },
    "compatibilidade": {
      "tipos_equipamento": [
        "notebook"
      ],
      "fabricantes_compativeis": [],
      "modelos_compativeis": [],
      "interfaces_padroes_requeridos": [],
      "restricoes": [
        "peça específica do modelo; em alguns equipamentos é parte de outra peça"
      ],
      "observacoes": "Verificar o part number e o modelo exato do equipamento antes da compra.",
      "status_verificacao": "requer_verificacao_por_modelo"
    },
    "termos_sinonimos": [
      "power button",
      "botão de ligar",
      "botão de energia"
    ],
    "componentes_relacionados": [
      {
        "peca_id": "PEC-0001",
        "relacao": "bateria"
      },
      {
        "peca_id": "PEC-0002",
        "relacao": "carregador"
      },
      {
        "peca_id": "PEC-0007",
        "relacao": "placa-mãe"
      }
    ],
    "palavras_chave": [
      "placa do botão liga/desliga",
      "placa do botao liga/desliga",
      "botão power",
      "botao power",
      "placa do botão de energia",
      "placa do botao de energia",
      "botão liga/desliga",
      "botao liga/desliga",
      "power button",
      "botão liga",
      "botao liga",
      "não liga botão",
      "nao liga botao",
      "botão de energia",
      "botao de energia",
      "botão preso",
      "botao preso",
      "liga só às vezes",
      "liga so as vezes",
      "botão de ligar",
      "botao de ligar",
      "não liga ao apertar o botão",
      "nao liga ao apertar o botao",
      "botão afundado ou preso",
      "botao afundado ou preso",
      "liga sozinho",
      "botão solto",
      "botao solto",
      "luz do botão não acende",
      "luz do botao nao acende"
    ],
    "referencias_relacionais": {
      "correspondencia_tipo_peca": null,
      "ids_peca": [],
      "ids_orcamento": []
    },
    "integracao_projeto": {
      "componente_afetado": "botao power"
    },
    "rastreabilidade": {
      "data_criacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "data_atualizacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "origem_informacoes": [
        "conhecimento_tecnico_geral",
        "anexos_do_projeto"
      ],
      "classificacao_informacoes": {
        "identificacao": "inferencia_tecnica",
        "especificacoes_tecnicas": "inferencia_tecnica",
        "sintomas_e_falhas": "inferencia_tecnica",
        "diagnostico_e_manutencao": "inferencia_tecnica",
        "compatibilidade": "nao_verificada",
        "referencias_relacionais": "verificada_nos_anexos"
      },
      "fontes_referencia": [
        {
          "id": "ANX01",
          "titulo": "Anexo do projeto: Anotações_para_o_Banco_de_Dados_No-SQL.pdf",
          "url": null
        }
      ],
      "nivel_confianca": "baixa",
      "observacoes": "Conteúdo baseado em conhecimento técnico geral (inferência técnica); sem fonte específica."
    }
  },
  {
    "peca_id": "PEC-0032",
    "nome": "Cooler (ventoinha) de notebook",
    "nomes_alternativos": [
      "ventoinha do notebook",
      "fan",
      "cooler",
      "ventilador do notebook"
    ],
    "categoria_principal": {
      "categoria_id": "CAT-07",
      "nome": "Refrigeração e controle térmico"
    },
    "categorias_secundarias": [],
    "descricao": "Ventoinha centrífuga que força o ar através do dissipador e o expele pela grade lateral ou traseira.",
    "tipo_componente": "ventoinha",
    "fabricante": null,
    "part_numbers": [],
    "especificacoes_tecnicas": {
      "tecnologia": "ventoinha centrífuga (blower) com motor DC",
      "interfaces_conectores": [
        "conector de poucos fios com a placa-mãe (varia por modelo)"
      ],
      "padroes_suportados": [],
      "atributos_especificos": {
        "observacao_especificacao": "tensão de operação e conector variam por modelo"
      }
    },
    "sintomas_associados": [
      "notebook esquentando",
      "ventoinha barulhenta",
      "ventoinha não gira",
      "desliga por superaquecimento",
      "erro de ventoinha na inicialização",
      "lentidão por temperatura"
    ],
    "falhas_comuns": [
      "rolamento desgastado",
      "ventoinha obstruída por poeira",
      "motor travado"
    ],
    "causas_possiveis": [
      "poeira acumulada",
      "desgaste",
      "falha de alimentação ou controle no conector"
    ],
    "diferenciacao_falhas": [
      "ventoinha limpa e girando com temperatura alta aponta pasta térmica ou dissipador; ventoinha parada ou erro de ventoinha na inicialização aponta ventoinha ou conector"
    ],
    "testes_diagnosticos": [
      {
        "teste": "Observar a rotação ao ligar e verificar mensagem de erro de ventoinha na BIOS",
        "ferramentas": [
          "BIOS",
          "inspeção visual"
        ],
        "nivel_exigido": "usuario"
      },
      {
        "teste": "Monitorar temperaturas sob carga e verificar redução de desempenho por temperatura",
        "ferramentas": [
          "software de monitoramento"
        ],
        "nivel_exigido": "usuario"
      },
      {
        "teste": "Limpar a poeira com ar comprimido, travando as pás para não girarem em excesso",
        "ferramentas": [
          "ar comprimido",
          "pincel"
        ],
        "nivel_exigido": "tecnico"
      }
    ],
    "manutencao": {
      "cuidados_tecnicos": [
        "desligar e desconectar a bateria",
        "não usar aspirador comum (eletricidade estática)",
        "evitar líquidos"
      ],
      "possiveis_solucoes": [
        "limpeza interna",
        "substituir a ventoinha",
        "reaplicar pasta térmica ao abrir o dissipador"
      ],
      "criterios_substituicao": [
        "rolamento ruidoso persistente",
        "ventoinha travada",
        "pás quebradas"
      ]
    },
    "compatibilidade": {
      "tipos_equipamento": [
        "notebook"
      ],
      "fabricantes_compativeis": [],
      "modelos_compativeis": [],
      "interfaces_padroes_requeridos": [],
      "restricoes": [
        "peça específica do modelo (formato e conector)"
      ],
      "observacoes": "Verificar o part number e o modelo exato do equipamento antes da compra.",
      "status_verificacao": "requer_verificacao_por_modelo"
    },
    "termos_sinonimos": [
      "fan",
      "ventilador",
      "blower",
      "cooler de notebook"
    ],
    "componentes_relacionados": [
      {
        "peca_id": "PEC-0033",
        "relacao": "dissipador que recebe o fluxo de ar"
      },
      {
        "peca_id": "PEC-0034",
        "relacao": "pasta térmica"
      },
      {
        "peca_id": "PEC-0020",
        "relacao": "carcaça com grades de ventilação"
      }
    ],
    "palavras_chave": [
      "cooler",
      "ventoinha do notebook",
      "fan",
      "ventilador do notebook",
      "ventoinha",
      "notebook esquentando",
      "superaquecimento",
      "barulho na ventoinha",
      "ventoinha parada",
      "desliga por temperatura",
      "ventilador",
      "blower",
      "cooler de notebook",
      "ventoinha barulhenta",
      "ventoinha não gira",
      "ventoinha nao gira",
      "desliga por superaquecimento",
      "erro de ventoinha na inicialização",
      "erro de ventoinha na inicializacao",
      "lentidão por temperatura",
      "lentidao por temperatura"
    ],
    "referencias_relacionais": {
      "correspondencia_tipo_peca": "Cooler",
      "ids_peca": [],
      "ids_orcamento": []
    },
    "integracao_projeto": {
      "componente_afetado": "cooler"
    },
    "rastreabilidade": {
      "data_criacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "data_atualizacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "origem_informacoes": [
        "pesquisa_web",
        "conhecimento_tecnico_geral",
        "anexos_do_projeto"
      ],
      "classificacao_informacoes": {
        "identificacao": "inferencia_tecnica",
        "especificacoes_tecnicas": "inferencia_tecnica",
        "sintomas_e_falhas": "fonte_externa",
        "diagnostico_e_manutencao": "inferencia_tecnica",
        "compatibilidade": "nao_verificada",
        "referencias_relacionais": "inferencia_tecnica"
      },
      "fontes_referencia": [
        {
          "id": "F17",
          "titulo": "Micro Center: Laptop overheating — causes and solutions",
          "url": "https://www.microcenter.com/site/mc-news/article/laptop-overheating-causes-and-solutions.aspx"
        },
        {
          "id": "F18",
          "titulo": "BGR: Why you should replace your laptop's thermal paste",
          "url": "https://bgr.com/1952486/why-you-should-replace-laptop-thermal-paste/"
        },
        {
          "id": "ANX01",
          "titulo": "Anexo do projeto: Anotações_para_o_Banco_de_Dados_No-SQL.pdf",
          "url": null
        }
      ],
      "nivel_confianca": "media",
      "observacoes": null
    }
  },
  {
    "peca_id": "PEC-0033",
    "nome": "Dissipador de calor com heatpipe de notebook",
    "nomes_alternativos": [
      "heatsink",
      "dissipador do notebook",
      "radiador do notebook",
      "dissipador de cobre"
    ],
    "categoria_principal": {
      "categoria_id": "CAT-07",
      "nome": "Refrigeração e controle térmico"
    },
    "categorias_secundarias": [],
    "descricao": "Conjunto metálico (geralmente cobre/alumínio com heatpipes) que conduz o calor da CPU/GPU até as aletas, onde a ventoinha o dissipa.",
    "tipo_componente": "dissipador",
    "fabricante": null,
    "part_numbers": [],
    "especificacoes_tecnicas": {
      "tecnologia": "dissipador metálico com heatpipes e aletas",
      "interfaces_conectores": [
        "fixação por parafusos sobre CPU/GPU, com pasta ou pad térmico"
      ],
      "padroes_suportados": [],
      "atributos_especificos": {
        "observacao_especificacao": "formato, número de heatpipes e pontos de contato variam por modelo"
      }
    },
    "sintomas_associados": [
      "notebook esquentando",
      "desliga por superaquecimento",
      "ventoinha sempre no máximo",
      "temperatura alta mesmo com fan limpo",
      "aletas entupidas",
      "dissipador solto"
    ],
    "falhas_comuns": [
      "aletas obstruídas por poeira",
      "contato deficiente com o chip",
      "heatpipe danificado"
    ],
    "causas_possiveis": [
      "poeira acumulada",
      "fixação frouxa",
      "pasta térmica seca",
      "impacto"
    ],
    "diferenciacao_falhas": [
      "temperatura alta com ventoinha e aletas limpas aponta pasta térmica ou contato do dissipador"
    ],
    "testes_diagnosticos": [
      {
        "teste": "Inspecionar aletas e saída de ar quanto a obstrução",
        "ferramentas": [
          "inspeção visual",
          "lanterna"
        ],
        "nivel_exigido": "tecnico"
      },
      {
        "teste": "Verificar firmeza da fixação e estado da pasta/pad térmico ao abrir",
        "ferramentas": [
          "chave de fenda"
        ],
        "nivel_exigido": "tecnico"
      }
    ],
    "manutencao": {
      "cuidados_tecnicos": [
        "desconectar a bateria antes de abrir",
        "apertar os parafusos na sequência indicada pelo fabricante"
      ],
      "possiveis_solucoes": [
        "limpar aletas e reaplicar pasta térmica",
        "substituir o dissipador se amassado ou com heatpipe danificado"
      ],
      "criterios_substituicao": [
        "heatpipe amassado ou aletas danificadas"
      ]
    },
    "compatibilidade": {
      "tipos_equipamento": [
        "notebook"
      ],
      "fabricantes_compativeis": [],
      "modelos_compativeis": [],
      "interfaces_padroes_requeridos": [],
      "restricoes": [
        "peça específica do modelo (pontos de contato e variantes com GPU dedicada)"
      ],
      "observacoes": "Verificar o part number e o modelo exato do equipamento antes da compra.",
      "status_verificacao": "requer_verificacao_por_modelo"
    },
    "termos_sinonimos": [
      "heatsink",
      "radiador",
      "dissipador de cobre"
    ],
    "componentes_relacionados": [
      {
        "peca_id": "PEC-0032",
        "relacao": "cooler que move o ar"
      },
      {
        "peca_id": "PEC-0034",
        "relacao": "pasta térmica na interface"
      },
      {
        "peca_id": "PEC-0037",
        "relacao": "thermal pad em chips de memória/VRM"
      }
    ],
    "palavras_chave": [
      "dissipador de calor com heatpipe de notebook",
      "heatsink",
      "dissipador do notebook",
      "radiador do notebook",
      "dissipador de cobre",
      "dissipador",
      "heatpipe",
      "superaquecimento",
      "aletas entupidas",
      "temperatura alta",
      "radiador",
      "notebook esquentando",
      "desliga por superaquecimento",
      "ventoinha sempre no máximo",
      "ventoinha sempre no maximo",
      "temperatura alta mesmo com fan limpo",
      "dissipador solto"
    ],
    "referencias_relacionais": {
      "correspondencia_tipo_peca": null,
      "ids_peca": [],
      "ids_orcamento": []
    },
    "integracao_projeto": {
      "componente_afetado": "dissipador"
    },
    "rastreabilidade": {
      "data_criacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "data_atualizacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "origem_informacoes": [
        "pesquisa_web",
        "conhecimento_tecnico_geral",
        "anexos_do_projeto"
      ],
      "classificacao_informacoes": {
        "identificacao": "inferencia_tecnica",
        "especificacoes_tecnicas": "inferencia_tecnica",
        "sintomas_e_falhas": "fonte_externa",
        "diagnostico_e_manutencao": "inferencia_tecnica",
        "compatibilidade": "nao_verificada",
        "referencias_relacionais": "verificada_nos_anexos"
      },
      "fontes_referencia": [
        {
          "id": "F17",
          "titulo": "Micro Center: Laptop overheating — causes and solutions",
          "url": "https://www.microcenter.com/site/mc-news/article/laptop-overheating-causes-and-solutions.aspx"
        },
        {
          "id": "ANX01",
          "titulo": "Anexo do projeto: Anotações_para_o_Banco_de_Dados_No-SQL.pdf",
          "url": null
        }
      ],
      "nivel_confianca": "media",
      "observacoes": null
    }
  },
  {
    "peca_id": "PEC-0034",
    "nome": "Pasta térmica (composto térmico)",
    "nomes_alternativos": [
      "pasta térmica",
      "thermal paste",
      "pasta de cpu",
      "composto térmico"
    ],
    "categoria_principal": {
      "categoria_id": "CAT-07",
      "nome": "Refrigeração e controle térmico"
    },
    "categorias_secundarias": [
      {
        "categoria_id": "CAT-02",
        "nome": "Placa-mãe e componentes eletrônicos"
      }
    ],
    "descricao": "Material aplicado entre o chip (CPU/GPU) e o dissipador para preencher imperfeições e melhorar a transferência de calor.",
    "tipo_componente": "material_termico",
    "fabricante": null,
    "part_numbers": [],
    "especificacoes_tecnicas": {
      "tecnologia": "composto térmico (pasta)",
      "interfaces_conectores": [],
      "padroes_suportados": [],
      "atributos_especificos": {
        "aplicacao": [
          "entre CPU/GPU e dissipador"
        ],
        "periodicidade_indicativa": "fontes consultadas citam substituição em torno de dois a quatro anos em muitos notebooks, conforme uso",
        "observacao_especificacao": "tipo e condutividade variam por produto"
      }
    },
    "sintomas_associados": [
      "superaquecimento",
      "desliga em carga",
      "ventoinha sempre no máximo",
      "temperatura alta em repouso",
      "lentidão por temperatura",
      "queda de desempenho em jogos"
    ],
    "falhas_comuns": [
      "pasta ressecada ou esfarelada",
      "aplicação inadequada (excesso ou falta)"
    ],
    "causas_possiveis": [
      "envelhecimento",
      "ciclos térmicos",
      "aplicação incorreta"
    ],
    "diferenciacao_falhas": [
      "temperaturas altas com ventoinha e aletas limpas sugerem pasta seca ou contato deficiente"
    ],
    "testes_diagnosticos": [
      {
        "teste": "Monitorar temperatura em repouso e sob carga",
        "ferramentas": [
          "software de monitoramento"
        ],
        "nivel_exigido": "usuario"
      },
      {
        "teste": "Inspecionar a pasta ao remover o dissipador (ressecada, esfarelada, falhas de contato)",
        "ferramentas": [
          "inspeção visual"
        ],
        "nivel_exigido": "tecnico"
      }
    ],
    "manutencao": {
      "cuidados_tecnicos": [
        "limpar chip e dissipador com álcool isopropílico antes de reaplicar",
        "não usar pasta condutora de eletricidade perto de contatos"
      ],
      "possiveis_solucoes": [
        "substituir a pasta térmica e verificar a fixação do dissipador"
      ],
      "criterios_substituicao": [
        "pasta ressecada ou contaminada durante a desmontagem"
      ]
    },
    "compatibilidade": {
      "tipos_equipamento": [
        "notebook",
        "desktop"
      ],
      "fabricantes_compativeis": [],
      "modelos_compativeis": [],
      "interfaces_padroes_requeridos": [],
      "restricoes": [
        "pasta não é específica de modelo; espessura de pad é outro caso (ver thermal pad)"
      ],
      "observacoes": "Verificar o part number e o modelo exato do equipamento antes da compra.",
      "status_verificacao": "requer_verificacao_por_modelo"
    },
    "termos_sinonimos": [
      "thermal paste",
      "composto térmico",
      "pasta de cpu"
    ],
    "componentes_relacionados": [
      {
        "peca_id": "PEC-0009",
        "relacao": "CPU desktop"
      },
      {
        "peca_id": "PEC-0033",
        "relacao": "dissipador de notebook"
      },
      {
        "peca_id": "PEC-0035",
        "relacao": "cooler de CPU desktop"
      }
    ],
    "palavras_chave": [
      "pasta térmica",
      "pasta termica",
      "thermal paste",
      "pasta de cpu",
      "composto térmico",
      "composto termico",
      "troca de pasta",
      "superaquecimento",
      "esquentando muito",
      "temperatura alta",
      "pasta seca",
      "desliga em carga",
      "ventoinha sempre no máximo",
      "ventoinha sempre no maximo",
      "temperatura alta em repouso",
      "lentidão por temperatura",
      "lentidao por temperatura",
      "queda de desempenho em jogos"
    ],
    "referencias_relacionais": {
      "correspondencia_tipo_peca": "Pasta termica",
      "ids_peca": [],
      "ids_orcamento": []
    },
    "integracao_projeto": {
      "componente_afetado": "pasta termica"
    },
    "rastreabilidade": {
      "data_criacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "data_atualizacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "origem_informacoes": [
        "pesquisa_web",
        "conhecimento_tecnico_geral",
        "anexos_do_projeto"
      ],
      "classificacao_informacoes": {
        "identificacao": "inferencia_tecnica",
        "especificacoes_tecnicas": "inferencia_tecnica",
        "sintomas_e_falhas": "fonte_externa",
        "diagnostico_e_manutencao": "inferencia_tecnica",
        "compatibilidade": "nao_verificada",
        "referencias_relacionais": "verificada_nos_anexos"
      },
      "fontes_referencia": [
        {
          "id": "F17",
          "titulo": "Micro Center: Laptop overheating — causes and solutions",
          "url": "https://www.microcenter.com/site/mc-news/article/laptop-overheating-causes-and-solutions.aspx"
        },
        {
          "id": "F18",
          "titulo": "BGR: Why you should replace your laptop's thermal paste",
          "url": "https://bgr.com/1952486/why-you-should-replace-laptop-thermal-paste/"
        },
        {
          "id": "ANX01",
          "titulo": "Anexo do projeto: Anotações_para_o_Banco_de_Dados_No-SQL.pdf",
          "url": null
        }
      ],
      "nivel_confianca": "media",
      "observacoes": null
    }
  },
  {
    "peca_id": "PEC-0035",
    "nome": "Cooler de CPU para desktop (dissipador com ventoinha)",
    "nomes_alternativos": [
      "cooler da cpu",
      "cooler do processador",
      "water cooler",
      "dissipador de cpu"
    ],
    "categoria_principal": {
      "categoria_id": "CAT-07",
      "nome": "Refrigeração e controle térmico"
    },
    "categorias_secundarias": [],
    "descricao": "Conjunto de dissipador e ventoinha instalado sobre a CPU do desktop (a ar) ou radiador/bomba (refrigeração líquida).",
    "tipo_componente": "cooler_cpu",
    "fabricante": null,
    "part_numbers": [],
    "especificacoes_tecnicas": {
      "tecnologia": "dissipador com ventoinha (ar) ou refrigeração líquida",
      "interfaces_conectores": [
        "conector de ventoinha de 3/4 pinos na placa-mãe",
        "fixação conforme soquete da CPU"
      ],
      "padroes_suportados": [],
      "atributos_especificos": {
        "observacao_especificacao": "compatibilidade de soquete e altura variam por modelo"
      }
    },
    "sintomas_associados": [
      "cpu esquentando",
      "cooler barulhento",
      "cooler não gira",
      "desliga por temperatura",
      "erro de cpu fan",
      "temperatura alta"
    ],
    "falhas_comuns": [
      "rolamento da ventoinha desgastado",
      "dissipador solto",
      "bomba (líquido) parada"
    ],
    "causas_possiveis": [
      "poeira",
      "desgaste",
      "fixação incorreta",
      "pasta térmica seca"
    ],
    "diferenciacao_falhas": [
      "erro de CPU fan na inicialização aponta ventoinha ou conector; temperatura alta com ventoinha girando aponta pasta térmica ou fixação"
    ],
    "testes_diagnosticos": [
      {
        "teste": "Verificar rotação da ventoinha e leitura de RPM na BIOS",
        "ferramentas": [
          "BIOS"
        ],
        "nivel_exigido": "usuario"
      },
      {
        "teste": "Monitorar temperatura da CPU sob carga",
        "ferramentas": [
          "software de monitoramento"
        ],
        "nivel_exigido": "usuario"
      },
      {
        "teste": "Inspecionar fixação e pasta térmica",
        "ferramentas": [
          "inspeção visual"
        ],
        "nivel_exigido": "tecnico"
      }
    ],
    "manutencao": {
      "cuidados_tecnicos": [
        "desligar e desconectar a fonte antes de abrir",
        "fixar o cooler uniformemente"
      ],
      "possiveis_solucoes": [
        "limpar poeira",
        "reaplicar pasta térmica",
        "substituir o cooler"
      ],
      "criterios_substituicao": [
        "ventoinha travada ou ruidosa",
        "fixação danificada"
      ]
    },
    "compatibilidade": {
      "tipos_equipamento": [
        "desktop"
      ],
      "fabricantes_compativeis": [],
      "modelos_compativeis": [],
      "interfaces_padroes_requeridos": [],
      "restricoes": [
        "o suporte deve ser compatível com o soquete da CPU",
        "a altura deve caber no gabinete"
      ],
      "observacoes": "Verificar o part number e o modelo exato do equipamento antes da compra.",
      "status_verificacao": "requer_verificacao_por_modelo"
    },
    "termos_sinonimos": [
      "CPU cooler",
      "dissipador",
      "ventoinha da CPU"
    ],
    "componentes_relacionados": [
      {
        "peca_id": "PEC-0009",
        "relacao": "CPU refrigerada"
      },
      {
        "peca_id": "PEC-0034",
        "relacao": "pasta térmica"
      },
      {
        "peca_id": "PEC-0036",
        "relacao": "ventoinhas do gabinete"
      }
    ],
    "palavras_chave": [
      "cooler de cpu para desktop",
      "cooler da cpu",
      "cooler do processador",
      "water cooler",
      "dissipador de cpu",
      "cooler",
      "cpu fan",
      "temperatura alta",
      "cooler barulhento",
      "cpu cooler",
      "dissipador",
      "ventoinha da cpu",
      "cpu esquentando",
      "cooler não gira",
      "cooler nao gira",
      "desliga por temperatura",
      "erro de cpu fan"
    ],
    "referencias_relacionais": {
      "correspondencia_tipo_peca": "Cooler",
      "ids_peca": [],
      "ids_orcamento": []
    },
    "integracao_projeto": {
      "componente_afetado": "cooler"
    },
    "rastreabilidade": {
      "data_criacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "data_atualizacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "origem_informacoes": [
        "pesquisa_web",
        "conhecimento_tecnico_geral",
        "anexos_do_projeto"
      ],
      "classificacao_informacoes": {
        "identificacao": "inferencia_tecnica",
        "especificacoes_tecnicas": "inferencia_tecnica",
        "sintomas_e_falhas": "fonte_externa",
        "diagnostico_e_manutencao": "inferencia_tecnica",
        "compatibilidade": "nao_verificada",
        "referencias_relacionais": "inferencia_tecnica"
      },
      "fontes_referencia": [
        {
          "id": "F17",
          "titulo": "Micro Center: Laptop overheating — causes and solutions",
          "url": "https://www.microcenter.com/site/mc-news/article/laptop-overheating-causes-and-solutions.aspx"
        },
        {
          "id": "ANX01",
          "titulo": "Anexo do projeto: Anotações_para_o_Banco_de_Dados_No-SQL.pdf",
          "url": null
        }
      ],
      "nivel_confianca": "media",
      "observacoes": null
    }
  },
  {
    "peca_id": "PEC-0036",
    "nome": "Ventoinha de gabinete (case fan)",
    "nomes_alternativos": [
      "fan do gabinete",
      "ventilador do gabinete",
      "case fan",
      "ventoinha traseira"
    ],
    "categoria_principal": {
      "categoria_id": "CAT-07",
      "nome": "Refrigeração e controle térmico"
    },
    "categorias_secundarias": [],
    "descricao": "Ventoinha que movimenta o ar dentro do gabinete do desktop, auxiliando a refrigeração de CPU, placa de vídeo e fonte.",
    "tipo_componente": "ventoinha",
    "fabricante": null,
    "part_numbers": [],
    "especificacoes_tecnicas": {
      "tecnologia": "ventoinha axial com motor DC",
      "interfaces_conectores": [
        "conector 3/4 pinos ou adaptador para fonte"
      ],
      "padroes_suportados": [],
      "atributos_especificos": {
        "tamanhos_comuns_mm": [
          80,
          92,
          120,
          140
        ],
        "observacao_especificacao": "tamanho, tensão e conector variam por gabinete"
      }
    },
    "sintomas_associados": [
      "computador esquentando",
      "ventoinha barulhenta",
      "ventoinha parada",
      "ruído de vibração",
      "fluxo de ar fraco",
      "temperaturas altas no gabinete"
    ],
    "falhas_comuns": [
      "rolamento desgastado",
      "obstrução por poeira",
      "motor parado"
    ],
    "causas_possiveis": [
      "poeira",
      "desgaste",
      "falha de alimentação"
    ],
    "diferenciacao_falhas": [
      "ruído de vibração pode vir de fixação frouxa; ventoinha parada aponta alimentação ou motor"
    ],
    "testes_diagnosticos": [
      {
        "teste": "Verificar rotação visualmente e por monitoramento de RPM",
        "ferramentas": [
          "BIOS",
          "inspeção visual"
        ],
        "nivel_exigido": "usuario"
      },
      {
        "teste": "Limpar poeira dos filtros e pás",
        "ferramentas": [
          "pincel",
          "ar comprimido"
        ],
        "nivel_exigido": "usuario"
      }
    ],
    "manutencao": {
      "cuidados_tecnicos": [
        "desligar e desconectar a fonte antes de mexer",
        "respeitar o sentido do fluxo de ar"
      ],
      "possiveis_solucoes": [
        "limpar",
        "substituir por ventoinha do mesmo tamanho e tensão"
      ],
      "criterios_substituicao": [
        "ventoinha travada ou ruidosa de forma persistente"
      ]
    },
    "compatibilidade": {
      "tipos_equipamento": [
        "desktop"
      ],
      "fabricantes_compativeis": [],
      "modelos_compativeis": [],
      "interfaces_padroes_requeridos": [],
      "restricoes": [
        "tamanho e furação devem corresponder ao gabinete",
        "verificar tensão e conector"
      ],
      "observacoes": "Verificar o part number e o modelo exato do equipamento antes da compra.",
      "status_verificacao": "requer_verificacao_por_modelo"
    },
    "termos_sinonimos": [
      "ventilador de gabinete",
      "fan",
      "cooler de gabinete"
    ],
    "componentes_relacionados": [
      {
        "peca_id": "PEC-0023",
        "relacao": "gabinete que abriga as ventoinhas"
      },
      {
        "peca_id": "PEC-0003",
        "relacao": "fonte beneficiada pela ventilação"
      },
      {
        "peca_id": "PEC-0035",
        "relacao": "cooler de CPU"
      }
    ],
    "palavras_chave": [
      "ventoinha de gabinete",
      "fan do gabinete",
      "ventilador do gabinete",
      "case fan",
      "ventoinha traseira",
      "ventoinha",
      "computador quente",
      "barulho ventoinha",
      "ventilador de gabinete",
      "fan",
      "cooler de gabinete",
      "computador esquentando",
      "ventoinha barulhenta",
      "ventoinha parada",
      "ruído de vibração",
      "ruido de vibracao",
      "fluxo de ar fraco",
      "temperaturas altas no gabinete"
    ],
    "referencias_relacionais": {
      "correspondencia_tipo_peca": "Cooler",
      "ids_peca": [],
      "ids_orcamento": []
    },
    "integracao_projeto": {
      "componente_afetado": "cooler"
    },
    "rastreabilidade": {
      "data_criacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "data_atualizacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "origem_informacoes": [
        "pesquisa_web",
        "conhecimento_tecnico_geral",
        "anexos_do_projeto"
      ],
      "classificacao_informacoes": {
        "identificacao": "inferencia_tecnica",
        "especificacoes_tecnicas": "inferencia_tecnica",
        "sintomas_e_falhas": "inferencia_tecnica",
        "diagnostico_e_manutencao": "inferencia_tecnica",
        "compatibilidade": "nao_verificada",
        "referencias_relacionais": "inferencia_tecnica"
      },
      "fontes_referencia": [
        {
          "id": "F17",
          "titulo": "Micro Center: Laptop overheating — causes and solutions",
          "url": "https://www.microcenter.com/site/mc-news/article/laptop-overheating-causes-and-solutions.aspx"
        },
        {
          "id": "ANX01",
          "titulo": "Anexo do projeto: Anotações_para_o_Banco_de_Dados_No-SQL.pdf",
          "url": null
        }
      ],
      "nivel_confianca": "media",
      "observacoes": null
    }
  },
  {
    "peca_id": "PEC-0037",
    "nome": "Thermal pad (almofada térmica)",
    "nomes_alternativos": [
      "pad térmico",
      "almofada térmica",
      "thermal pad",
      "pad de silicone térmico"
    ],
    "categoria_principal": {
      "categoria_id": "CAT-07",
      "nome": "Refrigeração e controle térmico"
    },
    "categorias_secundarias": [
      {
        "categoria_id": "CAT-02",
        "nome": "Placa-mãe e componentes eletrônicos"
      }
    ],
    "descricao": "Almofada compressível e condutora de calor usada entre dissipador e chips (memórias de vídeo, VRM) em que a folga é maior que a de pasta.",
    "tipo_componente": "material_termico",
    "fabricante": null,
    "part_numbers": [],
    "especificacoes_tecnicas": {
      "tecnologia": "almofada térmica compressível (silicone ou similar)",
      "interfaces_conectores": [],
      "padroes_suportados": [],
      "atributos_especificos": {
        "observacao_especificacao": "a espessura deve corresponder ao original; pad inadequado prejudica o contato"
      }
    },
    "sintomas_associados": [
      "superaquecimento da gpu",
      "vídeo com artefatos por calor",
      "vrm quente",
      "temperaturas altas após remover dissipador",
      "desliga em jogos",
      "memória de vídeo quente"
    ],
    "falhas_comuns": [
      "pad ressecado, rasgado ou compactado",
      "espessura incorreta"
    ],
    "causas_possiveis": [
      "envelhecimento",
      "reabertura do dissipador",
      "troca por espessura errada"
    ],
    "diferenciacao_falhas": [
      "temperaturas altas só em memória de vídeo ou VRM, com CPU/GPU ok, sugerem pad inadequado"
    ],
    "testes_diagnosticos": [
      {
        "teste": "Inspecionar o pad ao remover o dissipador: rasgos, ressecamento, marcas de contato",
        "ferramentas": [
          "inspeção visual"
        ],
        "nivel_exigido": "tecnico"
      },
      {
        "teste": "Comparar a espessura com o pad original e com marcas de contato",
        "ferramentas": [
          "paquímetro"
        ],
        "nivel_exigido": "tecnico"
      }
    ],
    "manutencao": {
      "cuidados_tecnicos": [
        "limpar resíduos com álcool isopropílico",
        "não sobrepor camadas sem avaliar a espessura"
      ],
      "possiveis_solucoes": [
        "substituir por pad de mesma espessura e condutividade adequada"
      ],
      "criterios_substituicao": [
        "pad rasgado, ressecado ou com contato deficiente"
      ]
    },
    "compatibilidade": {
      "tipos_equipamento": [
        "notebook",
        "desktop"
      ],
      "fabricantes_compativeis": [],
      "modelos_compativeis": [],
      "interfaces_padroes_requeridos": [],
      "restricoes": [
        "a espessura (mm) e as dimensões dependem da placa e do dissipador"
      ],
      "observacoes": "Verificar o part number e o modelo exato do equipamento antes da compra.",
      "status_verificacao": "requer_verificacao_por_modelo"
    },
    "termos_sinonimos": [
      "pad térmico",
      "almofada térmica",
      "thermal pad"
    ],
    "componentes_relacionados": [
      {
        "peca_id": "PEC-0040",
        "relacao": "placa de vídeo dedicada"
      },
      {
        "peca_id": "PEC-0033",
        "relacao": "dissipador de notebook"
      },
      {
        "peca_id": "PEC-0034",
        "relacao": "pasta térmica"
      }
    ],
    "palavras_chave": [
      "thermal pad",
      "pad térmico",
      "pad termico",
      "almofada térmica",
      "almofada termica",
      "pad de silicone térmico",
      "pad de silicone termico",
      "vrm quente",
      "memória de vídeo quente",
      "memoria de video quente",
      "artefatos por calor",
      "superaquecimento da gpu",
      "vídeo com artefatos por calor",
      "video com artefatos por calor",
      "temperaturas altas após remover dissipador",
      "temperaturas altas apos remover dissipador",
      "desliga em jogos"
    ],
    "referencias_relacionais": {
      "correspondencia_tipo_peca": null,
      "ids_peca": [],
      "ids_orcamento": []
    },
    "integracao_projeto": {
      "componente_afetado": "thermal pad"
    },
    "rastreabilidade": {
      "data_criacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "data_atualizacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "origem_informacoes": [
        "conhecimento_tecnico_geral",
        "anexos_do_projeto"
      ],
      "classificacao_informacoes": {
        "identificacao": "inferencia_tecnica",
        "especificacoes_tecnicas": "inferencia_tecnica",
        "sintomas_e_falhas": "inferencia_tecnica",
        "diagnostico_e_manutencao": "inferencia_tecnica",
        "compatibilidade": "nao_verificada",
        "referencias_relacionais": "verificada_nos_anexos"
      },
      "fontes_referencia": [
        {
          "id": "ANX01",
          "titulo": "Anexo do projeto: Anotações_para_o_Banco_de_Dados_No-SQL.pdf",
          "url": null
        }
      ],
      "nivel_confianca": "baixa",
      "observacoes": "Conteúdo baseado em conhecimento técnico geral (inferência técnica); sem fonte específica."
    }
  },
  {
    "peca_id": "PEC-0038",
    "nome": "Tela (painel LCD/LED) de notebook",
    "nomes_alternativos": [
      "display",
      "painel",
      "tela do notebook",
      "LCD",
      "tela LED"
    ],
    "categoria_principal": {
      "categoria_id": "CAT-08",
      "nome": "Vídeo e imagem"
    },
    "categorias_secundarias": [
      {
        "categoria_id": "CAT-04",
        "nome": "Estrutura, carcaça e componentes mecânicos"
      }
    ],
    "descricao": "Painel de cristal líquido com retroiluminação que exibe a imagem do notebook, ligado à placa-mãe por cabo de vídeo.",
    "tipo_componente": "painel_video",
    "fabricante": null,
    "part_numbers": [],
    "especificacoes_tecnicas": {
      "tecnologia": "painel LCD com retroiluminação LED (modelos antigos podem usar CCFL)",
      "interfaces_conectores": [
        "conector de vídeo eDP ou LVDS (conforme o modelo)"
      ],
      "padroes_suportados": [
        "eDP / LVDS"
      ],
      "dimensoes": "diagonal e resolução variam por modelo",
      "atributos_especificos": {
        "observacao_especificacao": "tipo de conector, número de pinos e resolução devem coincidir com o original"
      }
    },
    "sintomas_associados": [
      "tela quebrada",
      "tela trincada",
      "linhas na tela",
      "manchas na tela",
      "tela preta",
      "tela piscando",
      "pixels mortos",
      "imagem escura"
    ],
    "falhas_comuns": [
      "painel trincado ou com vazamento de cristal líquido",
      "linhas verticais ou horizontais",
      "falha de retroiluminação"
    ],
    "causas_possiveis": [
      "impacto ou pressão",
      "queda",
      "desgaste do cabo de vídeo",
      "defeito de fabricação"
    ],
    "diferenciacao_falhas": [
      "monitor externo exibindo normalmente e tela interna com falha indica painel ou cabo; piscar conforme o ângulo da tampa aponta o cabo de vídeo; trinca ou mancha escura indica painel"
    ],
    "testes_diagnosticos": [
      {
        "teste": "Conectar um monitor externo e comparar a imagem",
        "ferramentas": [
          "monitor externo",
          "cabo HDMI"
        ],
        "nivel_exigido": "usuario"
      },
      {
        "teste": "Observar se a falha varia com o ângulo da tampa e se aparece na tela da BIOS",
        "ferramentas": [
          "BIOS"
        ],
        "nivel_exigido": "usuario"
      },
      {
        "teste": "Inspecionar o painel quanto a trincas e manchas",
        "ferramentas": [
          "inspeção visual"
        ],
        "nivel_exigido": "usuario"
      }
    ],
    "manutencao": {
      "cuidados_tecnicos": [
        "não pressionar painel trincado",
        "evitar contato com cristal líquido vazado",
        "desconectar a bateria antes de trocar o painel"
      ],
      "possiveis_solucoes": [
        "substituir o painel por modelo compatível",
        "substituir o cabo de vídeo quando o defeito for do cabo"
      ],
      "criterios_substituicao": [
        "painel trincado, com manchas ou linhas persistentes"
      ]
    },
    "compatibilidade": {
      "tipos_equipamento": [
        "notebook"
      ],
      "fabricantes_compativeis": [],
      "modelos_compativeis": [],
      "interfaces_padroes_requeridos": [
        "eDP/LVDS"
      ],
      "restricoes": [
        "resolução, tipo de conector e fixação devem corresponder ao modelo"
      ],
      "observacoes": "Verificar o part number e o modelo exato do equipamento antes da compra.",
      "status_verificacao": "requer_verificacao_por_modelo"
    },
    "termos_sinonimos": [
      "display",
      "painel LCD",
      "monitor do notebook",
      "tela LED"
    ],
    "componentes_relacionados": [
      {
        "peca_id": "PEC-0039",
        "relacao": "cabo de vídeo"
      },
      {
        "peca_id": "PEC-0041",
        "relacao": "retroiluminação"
      },
      {
        "peca_id": "PEC-0019",
        "relacao": "dobradiças"
      }
    ],
    "palavras_chave": [
      "tela",
      "display",
      "painel",
      "tela do notebook",
      "lcd",
      "tela led",
      "tela quebrada",
      "tela trincada",
      "tela preta",
      "linhas na tela",
      "tela piscando",
      "pixels mortos",
      "tela manchada",
      "painel lcd",
      "monitor do notebook",
      "manchas na tela",
      "imagem escura"
    ],
    "referencias_relacionais": {
      "correspondencia_tipo_peca": "Tela LCD",
      "ids_peca": [],
      "ids_orcamento": []
    },
    "integracao_projeto": {
      "componente_afetado": "tela"
    },
    "rastreabilidade": {
      "data_criacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "data_atualizacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "origem_informacoes": [
        "pesquisa_web",
        "conhecimento_tecnico_geral",
        "anexos_do_projeto"
      ],
      "classificacao_informacoes": {
        "identificacao": "inferencia_tecnica",
        "especificacoes_tecnicas": "inferencia_tecnica",
        "sintomas_e_falhas": "fonte_externa",
        "diagnostico_e_manutencao": "fonte_externa",
        "compatibilidade": "nao_verificada",
        "referencias_relacionais": "verificada_nos_anexos"
      },
      "fontes_referencia": [
        {
          "id": "F01",
          "titulo": "Gartner: notebooks prone to hardware failure (CIO.com, 2006)",
          "url": "https://www.cio.com/article/258978/laptop-computers-gartner-notebook-pcs-prone-to-hardware-failure.html"
        },
        {
          "id": "F02",
          "titulo": "Report: PCs Getting More Reliable — benchmark Gartner (TechNewsWorld)",
          "url": "https://technewsworld.com/?p=79558"
        },
        {
          "id": "F03",
          "titulo": "Onsitego: white paper sobre problemas de notebooks (IndiaTV News)",
          "url": "https://www.indiatvnews.com/technology/news-82-pc-of-laptop-problems-are-hardware-related-report-693176"
        },
        {
          "id": "F04",
          "titulo": "Dynabook / J. Gold Associates: Old Laptops Can Put Business at Risk",
          "url": "https://us.dynabook.com/content/pc/b2c/downloads/tech-brief-pdfs/Old-Laptops-Can-Put-Business-at-Risk.pdf"
        },
        {
          "id": "F25",
          "titulo": "iFixit Answers: tela piscando e teste com monitor externo",
          "url": "https://ts.ifixit.com/Answers/History/865077"
        },
        {
          "id": "F26",
          "titulo": "Elektroda: diagnóstico de tela piscando (cabo eDP/dobradiça)",
          "url": "https://www.elektroda.com/qa,asus-laptop-screen-flashing.html"
        },
        {
          "id": "ANX01",
          "titulo": "Anexo do projeto: Anotações_para_o_Banco_de_Dados_No-SQL.pdf",
          "url": null
        }
      ],
      "nivel_confianca": "media",
      "observacoes": null
    }
  },
  {
    "peca_id": "PEC-0039",
    "nome": "Cabo flat de vídeo (eDP/LVDS) da tela",
    "nomes_alternativos": [
      "cabo da tela",
      "flat da tela",
      "cabo de vídeo do notebook",
      "cabo LVDS",
      "cabo eDP"
    ],
    "categoria_principal": {
      "categoria_id": "CAT-08",
      "nome": "Vídeo e imagem"
    },
    "categorias_secundarias": [
      {
        "categoria_id": "CAT-03",
        "nome": "Portas, conectores e comunicação"
      }
    ],
    "descricao": "Cabo flexível que leva o sinal de vídeo da placa-mãe ao painel, passando pela região da dobradiça.",
    "tipo_componente": "cabo_flat",
    "fabricante": null,
    "part_numbers": [],
    "especificacoes_tecnicas": {
      "tecnologia": "cabo de vídeo eDP ou LVDS",
      "interfaces_conectores": [
        "conector na placa-mãe",
        "conector no painel"
      ],
      "padroes_suportados": [
        "eDP / LVDS"
      ],
      "atributos_especificos": {
        "observacao_especificacao": "número de pinos e formato variam por modelo"
      }
    },
    "sintomas_associados": [
      "tela piscando",
      "linhas na tela",
      "tela preta",
      "falha conforme o ângulo da tampa",
      "imagem só no monitor externo",
      "tela com listras ao mexer"
    ],
    "falhas_comuns": [
      "fadiga do cabo junto à dobradiça",
      "conector mal encaixado",
      "condutores rompidos"
    ],
    "causas_possiveis": [
      "abrir e fechar a tampa repetidamente",
      "tração na dobradiça",
      "desmontagem anterior"
    ],
    "diferenciacao_falhas": [
      "falha que varia com o ângulo da tampa e imagem normal no monitor externo apontam o cabo; falha também no monitor externo aponta GPU ou placa"
    ],
    "testes_diagnosticos": [
      {
        "teste": "Testar com monitor externo",
        "ferramentas": [
          "monitor externo"
        ],
        "nivel_exigido": "usuario"
      },
      {
        "teste": "Mover lentamente a tampa observando a imagem",
        "ferramentas": [
          "inspeção visual"
        ],
        "nivel_exigido": "usuario"
      },
      {
        "teste": "Reassentar o cabo em ambas as pontas",
        "ferramentas": [
          "ferramenta plástica"
        ],
        "nivel_exigido": "tecnico"
      }
    ],
    "manutencao": {
      "cuidados_tecnicos": [
        "desconectar a bateria antes de abrir",
        "conectores frágeis; não puxar pelo cabo"
      ],
      "possiveis_solucoes": [
        "reassentar o cabo",
        "substituir o cabo de vídeo"
      ],
      "criterios_substituicao": [
        "cabo com falha confirmada por troca de teste"
      ]
    },
    "compatibilidade": {
      "tipos_equipamento": [
        "notebook"
      ],
      "fabricantes_compativeis": [],
      "modelos_compativeis": [],
      "interfaces_padroes_requeridos": [],
      "restricoes": [
        "o cabo é específico do modelo e da resolução/painel"
      ],
      "observacoes": "Verificar o part number e o modelo exato do equipamento antes da compra.",
      "status_verificacao": "requer_verificacao_por_modelo"
    },
    "termos_sinonimos": [
      "cabo LVDS",
      "cabo eDP",
      "flat de vídeo"
    ],
    "componentes_relacionados": [
      {
        "peca_id": "PEC-0038",
        "relacao": "painel de tela"
      },
      {
        "peca_id": "PEC-0019",
        "relacao": "dobradiça que o flexiona"
      },
      {
        "peca_id": "PEC-0007",
        "relacao": "placa-mãe com o conector"
      }
    ],
    "palavras_chave": [
      "cabo flat de vídeo",
      "cabo flat de video",
      "cabo da tela",
      "flat da tela",
      "cabo de vídeo do notebook",
      "cabo de video do notebook",
      "cabo lvds",
      "cabo edp",
      "cabo flat da tela",
      "tela piscando",
      "linhas na tela",
      "tela falhando ao mexer",
      "flat de vídeo",
      "flat de video",
      "tela preta",
      "falha conforme o ângulo da tampa",
      "falha conforme o angulo da tampa",
      "imagem só no monitor externo",
      "imagem so no monitor externo",
      "tela com listras ao mexer"
    ],
    "referencias_relacionais": {
      "correspondencia_tipo_peca": "Cabo flat",
      "ids_peca": [],
      "ids_orcamento": []
    },
    "integracao_projeto": {
      "componente_afetado": "cabo flat"
    },
    "rastreabilidade": {
      "data_criacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "data_atualizacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "origem_informacoes": [
        "pesquisa_web",
        "conhecimento_tecnico_geral",
        "anexos_do_projeto"
      ],
      "classificacao_informacoes": {
        "identificacao": "inferencia_tecnica",
        "especificacoes_tecnicas": "inferencia_tecnica",
        "sintomas_e_falhas": "fonte_externa",
        "diagnostico_e_manutencao": "fonte_externa",
        "compatibilidade": "nao_verificada",
        "referencias_relacionais": "inferencia_tecnica"
      },
      "fontes_referencia": [
        {
          "id": "F25",
          "titulo": "iFixit Answers: tela piscando e teste com monitor externo",
          "url": "https://ts.ifixit.com/Answers/History/865077"
        },
        {
          "id": "F26",
          "titulo": "Elektroda: diagnóstico de tela piscando (cabo eDP/dobradiça)",
          "url": "https://www.elektroda.com/qa,asus-laptop-screen-flashing.html"
        },
        {
          "id": "ANX01",
          "titulo": "Anexo do projeto: Anotações_para_o_Banco_de_Dados_No-SQL.pdf",
          "url": null
        }
      ],
      "nivel_confianca": "media",
      "observacoes": null
    }
  },
  {
    "peca_id": "PEC-0040",
    "nome": "Placa de vídeo dedicada (GPU PCIe) para desktop",
    "nomes_alternativos": [
      "placa de vídeo",
      "placa gráfica",
      "GPU",
      "vga"
    ],
    "categoria_principal": {
      "categoria_id": "CAT-08",
      "nome": "Vídeo e imagem"
    },
    "categorias_secundarias": [
      {
        "categoria_id": "CAT-02",
        "nome": "Placa-mãe e componentes eletrônicos"
      }
    ],
    "descricao": "Placa de expansão que processa e envia imagem ao monitor, instalada em slot PCIe e alimentada pela fonte.",
    "tipo_componente": "placa_expansao",
    "fabricante": null,
    "part_numbers": [],
    "especificacoes_tecnicas": {
      "tecnologia": "placa gráfica com GPU, memória de vídeo, VRM e sistema de refrigeração",
      "interfaces_conectores": [
        "slot PCIe",
        "conectores de energia PCIe (conforme modelo)",
        "saídas de vídeo (HDMI, DisplayPort etc.)"
      ],
      "padroes_suportados": [
        "PCIe"
      ],
      "atributos_especificos": {
        "observacao_especificacao": "consumo, tamanho e conectores variam por modelo"
      }
    },
    "sintomas_associados": [
      "sem imagem",
      "artefatos na tela",
      "tela preta ao jogar",
      "desliga em jogos",
      "ventoinha da placa de vídeo barulhenta",
      "temperatura alta da gpu"
    ],
    "falhas_comuns": [
      "falha de solda da GPU ou da memória de vídeo",
      "ventoinha com defeito",
      "VRM com falha"
    ],
    "causas_possiveis": [
      "superaquecimento",
      "poeira",
      "envelhecimento",
      "fonte insuficiente"
    ],
    "diferenciacao_falhas": [
      "artefatos que aparecem em qualquer tela e na BIOS apontam hardware da placa; falhas apenas em jogos pesados sugerem temperatura ou fonte"
    ],
    "testes_diagnosticos": [
      {
        "teste": "Testar em outro computador ou com saída de vídeo integrada",
        "ferramentas": [
          "computador de teste"
        ],
        "nivel_exigido": "tecnico"
      },
      {
        "teste": "Monitorar temperatura e verificar ventoinhas",
        "ferramentas": [
          "software de monitoramento"
        ],
        "nivel_exigido": "usuario"
      },
      {
        "teste": "Verificar conectores de energia e assentamento no slot PCIe",
        "ferramentas": [
          "inspeção visual"
        ],
        "nivel_exigido": "tecnico"
      }
    ],
    "manutencao": {
      "cuidados_tecnicos": [
        "desligar e desconectar a fonte antes de instalar",
        "não forçar a trava do slot"
      ],
      "possiveis_solucoes": [
        "limpeza e troca de pasta térmica/pads",
        "substituir ventoinhas",
        "reparo de solda por especialista",
        "substituir a placa"
      ],
      "criterios_substituicao": [
        "falha de GPU ou memória confirmada sem reparo viável"
      ]
    },
    "compatibilidade": {
      "tipos_equipamento": [
        "desktop"
      ],
      "fabricantes_compativeis": [],
      "modelos_compativeis": [],
      "interfaces_padroes_requeridos": [
        "PCIe"
      ],
      "restricoes": [
        "a fonte deve atender ao consumo e conectores",
        "o comprimento e a largura devem caber no gabinete"
      ],
      "observacoes": "Verificar o part number e o modelo exato do equipamento antes da compra.",
      "status_verificacao": "requer_verificacao_por_modelo"
    },
    "termos_sinonimos": [
      "placa gráfica",
      "GPU",
      "vga",
      "placa de vídeo dedicada"
    ],
    "componentes_relacionados": [
      {
        "peca_id": "PEC-0037",
        "relacao": "thermal pad da memória e VRM"
      },
      {
        "peca_id": "PEC-0003",
        "relacao": "fonte que a alimenta"
      },
      {
        "peca_id": "PEC-0008",
        "relacao": "placa-mãe com o slot PCIe"
      }
    ],
    "palavras_chave": [
      "placa de vídeo dedicada",
      "placa de video dedicada",
      "placa de vídeo",
      "placa de video",
      "placa gráfica",
      "placa grafica",
      "gpu",
      "vga",
      "artefatos",
      "sem imagem",
      "tela preta jogos",
      "gpu esquentando",
      "artefatos na tela",
      "tela preta ao jogar",
      "desliga em jogos",
      "ventoinha da placa de vídeo barulhenta",
      "ventoinha da placa de video barulhenta",
      "temperatura alta da gpu"
    ],
    "referencias_relacionais": {
      "correspondencia_tipo_peca": null,
      "ids_peca": [],
      "ids_orcamento": []
    },
    "integracao_projeto": {
      "componente_afetado": "placa de video"
    },
    "rastreabilidade": {
      "data_criacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "data_atualizacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "origem_informacoes": [
        "pesquisa_web",
        "conhecimento_tecnico_geral",
        "anexos_do_projeto"
      ],
      "classificacao_informacoes": {
        "identificacao": "inferencia_tecnica",
        "especificacoes_tecnicas": "inferencia_tecnica",
        "sintomas_e_falhas": "inferencia_tecnica",
        "diagnostico_e_manutencao": "inferencia_tecnica",
        "compatibilidade": "nao_verificada",
        "referencias_relacionais": "verificada_nos_anexos"
      },
      "fontes_referencia": [
        {
          "id": "F22",
          "titulo": "Hark Tech: BGA reflow vs reball",
          "url": "https://harktech.co.uk/help/bga-reflow-vs-reball-what-the-difference-matters"
        },
        {
          "id": "ANX01",
          "titulo": "Anexo do projeto: Anotações_para_o_Banco_de_Dados_No-SQL.pdf",
          "url": null
        }
      ],
      "nivel_confianca": "media",
      "observacoes": null
    }
  },
  {
    "peca_id": "PEC-0041",
    "nome": "Barra de LED de backlight da tela",
    "nomes_alternativos": [
      "backlight",
      "led da tela",
      "retroiluminação",
      "barra de led"
    ],
    "categoria_principal": {
      "categoria_id": "CAT-08",
      "nome": "Vídeo e imagem"
    },
    "categorias_secundarias": [],
    "descricao": "Tira de LEDs que ilumina o painel LCD por trás ou pela borda; sua falha deixa a imagem muito escura ou invisível.",
    "tipo_componente": "iluminacao_tela",
    "fabricante": null,
    "part_numbers": [],
    "especificacoes_tecnicas": {
      "tecnologia": "barra de LEDs de retroiluminação",
      "interfaces_conectores": [
        "conector da barra no painel ou na placa de alimentação"
      ],
      "padroes_suportados": [],
      "atributos_especificos": {
        "observacao_especificacao": "em muitos notebooks a barra faz parte do conjunto do painel"
      }
    },
    "sintomas_associados": [
      "tela escura",
      "imagem visível só com lanterna",
      "tela preta com imagem fraca",
      "brilho piscando",
      "metade da tela escura",
      "brilho não ajusta"
    ],
    "falhas_comuns": [
      "LEDs queimados",
      "falha da alimentação do backlight"
    ],
    "causas_possiveis": [
      "envelhecimento",
      "superaquecimento",
      "dano mecânico"
    ],
    "diferenciacao_falhas": [
      "imagem fraca visível sob luz forte, com monitor externo normal, indica retroiluminação; imagem ausente também no monitor externo aponta GPU"
    ],
    "testes_diagnosticos": [
      {
        "teste": "Iluminar a tela com lanterna em ângulo para ver se há imagem fraca",
        "ferramentas": [
          "lanterna"
        ],
        "nivel_exigido": "usuario"
      },
      {
        "teste": "Testar com monitor externo",
        "ferramentas": [
          "monitor externo"
        ],
        "nivel_exigido": "usuario"
      },
      {
        "teste": "Verificar controle de brilho e driver",
        "ferramentas": [
          "Windows"
        ],
        "nivel_exigido": "usuario"
      }
    ],
    "manutencao": {
      "cuidados_tecnicos": [
        "a desmontagem do painel é delicada",
        "desconectar a bateria"
      ],
      "possiveis_solucoes": [
        "substituir a barra de LED (técnico) ou o painel completo"
      ],
      "criterios_substituicao": [
        "backlight sem retorno após verificação de cabo e configurações"
      ]
    },
    "compatibilidade": {
      "tipos_equipamento": [
        "notebook"
      ],
      "fabricantes_compativeis": [],
      "modelos_compativeis": [],
      "interfaces_padroes_requeridos": [],
      "restricoes": [
        "peça específica do painel"
      ],
      "observacoes": "Verificar o part number e o modelo exato do equipamento antes da compra.",
      "status_verificacao": "requer_verificacao_por_modelo"
    },
    "termos_sinonimos": [
      "retroiluminação",
      "backlight",
      "LED de tela"
    ],
    "componentes_relacionados": [
      {
        "peca_id": "PEC-0038",
        "relacao": "painel de tela"
      },
      {
        "peca_id": "PEC-0042",
        "relacao": "inversor (modelos CCFL)"
      },
      {
        "peca_id": "PEC-0039",
        "relacao": "cabo de vídeo"
      }
    ],
    "palavras_chave": [
      "barra de led de backlight da tela",
      "backlight",
      "led da tela",
      "retroiluminação",
      "retroiluminacao",
      "barra de led",
      "tela escura",
      "imagem fraca",
      "tela preta com imagem",
      "brilho",
      "led de tela",
      "imagem visível só com lanterna",
      "imagem visivel so com lanterna",
      "tela preta com imagem fraca",
      "brilho piscando",
      "metade da tela escura",
      "brilho não ajusta",
      "brilho nao ajusta"
    ],
    "referencias_relacionais": {
      "correspondencia_tipo_peca": null,
      "ids_peca": [],
      "ids_orcamento": []
    },
    "integracao_projeto": {
      "componente_afetado": "tela"
    },
    "rastreabilidade": {
      "data_criacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "data_atualizacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "origem_informacoes": [
        "pesquisa_web",
        "conhecimento_tecnico_geral",
        "anexos_do_projeto"
      ],
      "classificacao_informacoes": {
        "identificacao": "inferencia_tecnica",
        "especificacoes_tecnicas": "inferencia_tecnica",
        "sintomas_e_falhas": "fonte_externa",
        "diagnostico_e_manutencao": "inferencia_tecnica",
        "compatibilidade": "nao_verificada",
        "referencias_relacionais": "verificada_nos_anexos"
      },
      "fontes_referencia": [
        {
          "id": "F25",
          "titulo": "iFixit Answers: tela piscando e teste com monitor externo",
          "url": "https://ts.ifixit.com/Answers/History/865077"
        },
        {
          "id": "F26",
          "titulo": "Elektroda: diagnóstico de tela piscando (cabo eDP/dobradiça)",
          "url": "https://www.elektroda.com/qa,asus-laptop-screen-flashing.html"
        },
        {
          "id": "ANX01",
          "titulo": "Anexo do projeto: Anotações_para_o_Banco_de_Dados_No-SQL.pdf",
          "url": null
        }
      ],
      "nivel_confianca": "baixa",
      "observacoes": null
    }
  },
  {
    "peca_id": "PEC-0042",
    "nome": "Inversor (inverter) de backlight CCFL",
    "nomes_alternativos": [
      "inverter da tela",
      "placa inversora",
      "inversor de tela",
      "inverter"
    ],
    "categoria_principal": {
      "categoria_id": "CAT-08",
      "nome": "Vídeo e imagem"
    },
    "categorias_secundarias": [
      {
        "categoria_id": "CAT-01",
        "nome": "Alimentação, energia e carregamento"
      }
    ],
    "descricao": "Placa que gera a tensão alta para lâmpadas CCFL em telas antigas de notebooks e monitores.",
    "tipo_componente": "iluminacao_tela",
    "fabricante": null,
    "part_numbers": [],
    "especificacoes_tecnicas": {
      "tecnologia": "conversor de alta tensão para lâmpadas CCFL",
      "interfaces_conectores": [
        "conector de entrada e saída para lâmpadas"
      ],
      "padroes_suportados": [],
      "atributos_especificos": {
        "observacao_especificacao": "aplica-se a telas com retroiluminação CCFL, comuns em equipamentos antigos"
      }
    },
    "sintomas_associados": [
      "tela escura",
      "tela rosada",
      "tela pisca ao ligar",
      "zumbido na tela",
      "imagem some após alguns segundos",
      "backlight não acende"
    ],
    "falhas_comuns": [
      "inversor queimado",
      "lâmpada CCFL esgotada"
    ],
    "causas_possiveis": [
      "envelhecimento",
      "umidade",
      "sobretensão"
    ],
    "diferenciacao_falhas": [
      "imagem apenas fraca com inversor suspeito: diferenciar inversor e lâmpada exige teste com peça conhecida"
    ],
    "testes_diagnosticos": [
      {
        "teste": "Verificar imagem fraca com lanterna e testar monitor externo",
        "ferramentas": [
          "lanterna",
          "monitor externo"
        ],
        "nivel_exigido": "usuario"
      },
      {
        "teste": "Testar com inversor compatível, se disponível",
        "ferramentas": [
          "peça de teste"
        ],
        "nivel_exigido": "especializado"
      }
    ],
    "manutencao": {
      "cuidados_tecnicos": [
        "alta tensão presente na saída do inversor: apenas técnico",
        "desconectar a bateria"
      ],
      "possiveis_solucoes": [
        "substituir o inversor",
        "substituir a lâmpada ou o painel"
      ],
      "criterios_substituicao": [
        "inversor com falha confirmada em teste"
      ]
    },
    "compatibilidade": {
      "tipos_equipamento": [
        "notebook"
      ],
      "fabricantes_compativeis": [],
      "modelos_compativeis": [],
      "interfaces_padroes_requeridos": [],
      "restricoes": [
        "somente em telas CCFL; telas LED não usam inversor"
      ],
      "observacoes": "Verificar o part number e o modelo exato do equipamento antes da compra.",
      "status_verificacao": "requer_verificacao_por_modelo"
    },
    "termos_sinonimos": [
      "inverter",
      "placa inversora",
      "conversor CCFL"
    ],
    "componentes_relacionados": [
      {
        "peca_id": "PEC-0041",
        "relacao": "backlight LED (tecnologia alternativa)"
      },
      {
        "peca_id": "PEC-0038",
        "relacao": "painel de tela"
      }
    ],
    "palavras_chave": [
      "inversor",
      "inverter da tela",
      "placa inversora",
      "inversor de tela",
      "inverter",
      "tela escura",
      "backlight",
      "ccfl",
      "tela rosada",
      "conversor ccfl",
      "tela pisca ao ligar",
      "zumbido na tela",
      "imagem some após alguns segundos",
      "imagem some apos alguns segundos",
      "backlight não acende",
      "backlight nao acende"
    ],
    "referencias_relacionais": {
      "correspondencia_tipo_peca": null,
      "ids_peca": [],
      "ids_orcamento": []
    },
    "integracao_projeto": {
      "componente_afetado": "tela"
    },
    "rastreabilidade": {
      "data_criacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "data_atualizacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "origem_informacoes": [
        "conhecimento_tecnico_geral",
        "anexos_do_projeto"
      ],
      "classificacao_informacoes": {
        "identificacao": "inferencia_tecnica",
        "especificacoes_tecnicas": "inferencia_tecnica",
        "sintomas_e_falhas": "inferencia_tecnica",
        "diagnostico_e_manutencao": "inferencia_tecnica",
        "compatibilidade": "nao_verificada",
        "referencias_relacionais": "verificada_nos_anexos"
      },
      "fontes_referencia": [
        {
          "id": "ANX01",
          "titulo": "Anexo do projeto: Anotações_para_o_Banco_de_Dados_No-SQL.pdf",
          "url": null
        }
      ],
      "nivel_confianca": "baixa",
      "observacoes": "Conteúdo baseado em conhecimento técnico geral (inferência técnica); sem fonte específica."
    }
  },
  {
    "peca_id": "PEC-0043",
    "nome": "Chip gráfico (GPU) BGA de notebook",
    "nomes_alternativos": [
      "chip de vídeo",
      "gpu soldada",
      "chip gráfico bga",
      "placa de vídeo do notebook"
    ],
    "categoria_principal": {
      "categoria_id": "CAT-08",
      "nome": "Vídeo e imagem"
    },
    "categorias_secundarias": [
      {
        "categoria_id": "CAT-02",
        "nome": "Placa-mãe e componentes eletrônicos"
      }
    ],
    "descricao": "Chip gráfico soldado à placa-mãe em encapsulamento BGA; falhas de solda podem causar tela preta, artefatos ou travamentos.",
    "tipo_componente": "chip_bga",
    "fabricante": null,
    "part_numbers": [],
    "especificacoes_tecnicas": {
      "tecnologia": "circuito integrado gráfico em encapsulamento BGA",
      "interfaces_conectores": [
        "soldado à placa-mãe (ball grid array)"
      ],
      "padroes_suportados": [],
      "atributos_especificos": {
        "observacao_especificacao": "modelo do chip e solda variam por placa"
      }
    },
    "sintomas_associados": [
      "tela preta",
      "artefatos na tela",
      "imagem com listras",
      "trava ao abrir jogo",
      "reinicia sob carga gráfica",
      "sem vídeo mas liga"
    ],
    "falhas_comuns": [
      "falha de solda por ciclos térmicos",
      "chip danificado",
      "memória de vídeo defeituosa"
    ],
    "causas_possiveis": [
      "ciclos de aquecimento e resfriamento",
      "superaquecimento",
      "impacto"
    ],
    "diferenciacao_falhas": [
      "artefatos na BIOS e no monitor externo apontam o hardware gráfico; falhas só sob carga sugerem térmica ou solda"
    ],
    "testes_diagnosticos": [
      {
        "teste": "Testar monitor externo e BIOS, e monitorar temperatura",
        "ferramentas": [
          "monitor externo",
          "software de monitoramento"
        ],
        "nivel_exigido": "usuario"
      },
      {
        "teste": "Análise em bancada e reflow/reball por especialista",
        "ferramentas": [
          "estação de retrabalho BGA"
        ],
        "nivel_exigido": "especializado"
      }
    ],
    "manutencao": {
      "cuidados_tecnicos": [
        "procedimento exclusivo para técnico especializado",
        "reflow pode reduzir confiabilidade a longo prazo, e não é solução definitiva"
      ],
      "possiveis_solucoes": [
        "reflow/reball",
        "substituir a placa-mãe"
      ],
      "criterios_substituicao": [
        "falha de solda reincidente após reparo",
        "chip danificado sem reparo viável"
      ]
    },
    "compatibilidade": {
      "tipos_equipamento": [
        "notebook"
      ],
      "fabricantes_compativeis": [],
      "modelos_compativeis": [],
      "interfaces_padroes_requeridos": [],
      "restricoes": [
        "chip é específico da placa; substituição envolve retrabalho BGA"
      ],
      "observacoes": "Verificar o part number e o modelo exato do equipamento antes da compra.",
      "status_verificacao": "requer_verificacao_por_modelo"
    },
    "termos_sinonimos": [
      "BGA",
      "reball",
      "chip gráfico"
    ],
    "componentes_relacionados": [
      {
        "peca_id": "PEC-0007",
        "relacao": "placa-mãe de notebook"
      },
      {
        "peca_id": "PEC-0033",
        "relacao": "dissipador que refrigera o chip"
      },
      {
        "peca_id": "PEC-0034",
        "relacao": "pasta térmica"
      }
    ],
    "palavras_chave": [
      "chip gráfico",
      "chip grafico",
      "chip de vídeo",
      "chip de video",
      "gpu soldada",
      "chip gráfico bga",
      "chip grafico bga",
      "placa de vídeo do notebook",
      "placa de video do notebook",
      "gpu",
      "bga",
      "reballing",
      "reflow",
      "tela preta",
      "artefatos",
      "listras na tela",
      "reball",
      "artefatos na tela",
      "imagem com listras",
      "trava ao abrir jogo",
      "reinicia sob carga gráfica",
      "reinicia sob carga grafica",
      "sem vídeo mas liga",
      "sem video mas liga"
    ],
    "referencias_relacionais": {
      "correspondencia_tipo_peca": null,
      "ids_peca": [],
      "ids_orcamento": []
    },
    "integracao_projeto": {
      "componente_afetado": "placa de video"
    },
    "rastreabilidade": {
      "data_criacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "data_atualizacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "origem_informacoes": [
        "pesquisa_web",
        "conhecimento_tecnico_geral",
        "anexos_do_projeto"
      ],
      "classificacao_informacoes": {
        "identificacao": "inferencia_tecnica",
        "especificacoes_tecnicas": "inferencia_tecnica",
        "sintomas_e_falhas": "inferencia_tecnica",
        "diagnostico_e_manutencao": "inferencia_tecnica",
        "compatibilidade": "nao_verificada",
        "referencias_relacionais": "verificada_nos_anexos"
      },
      "fontes_referencia": [
        {
          "id": "F21",
          "titulo": "Wikipedia: Rework (electronics)",
          "url": "https://en.wikipedia.org/wiki/Rework_(electronics)"
        },
        {
          "id": "F22",
          "titulo": "Hark Tech: BGA reflow vs reball",
          "url": "https://harktech.co.uk/help/bga-reflow-vs-reball-what-the-difference-matters"
        },
        {
          "id": "ANX01",
          "titulo": "Anexo do projeto: Anotações_para_o_Banco_de_Dados_No-SQL.pdf",
          "url": null
        }
      ],
      "nivel_confianca": "baixa",
      "observacoes": "Reflow/reball exige especialista; efetividade varia e não deve ser tratada como garantida."
    }
  },
  {
    "peca_id": "PEC-0044",
    "nome": "SSD SATA 2,5\"",
    "nomes_alternativos": [
      "ssd",
      "ssd sata",
      "unidade de estado sólido",
      "disco ssd"
    ],
    "categoria_principal": {
      "categoria_id": "CAT-09",
      "nome": "Armazenamento e memória"
    },
    "categorias_secundarias": [],
    "descricao": "Unidade de armazenamento em memória flash com interface SATA, no formato de 2,5\" dos discos tradicionais.",
    "tipo_componente": "armazenamento_ssd",
    "fabricante": null,
    "part_numbers": [],
    "especificacoes_tecnicas": {
      "tecnologia": "memória flash NAND com controlador (SSD)",
      "interfaces_conectores": [
        "conector SATA de dados e alimentação SATA"
      ],
      "padroes_suportados": [
        "SATA III (6 Gb/s), compatível com versões anteriores"
      ],
      "dimensoes": "2,5 polegadas (altura geralmente 7 mm)",
      "atributos_especificos": {
        "observacao_especificacao": "capacidade e desempenho variam por modelo"
      }
    },
    "sintomas_associados": [
      "computador lento",
      "disco não reconhecido",
      "travamentos ao gravar",
      "tela azul ao acessar o disco",
      "arquivos corrompidos",
      "windows não inicia"
    ],
    "falhas_comuns": [
      "falha do controlador ou do firmware",
      "desgaste das células flash",
      "erros de leitura e gravação"
    ],
    "causas_possiveis": [
      "desgaste por gravações",
      "falha de firmware",
      "queda de energia",
      "cabo ou porta SATA defeituosos"
    ],
    "diferenciacao_falhas": [
      "testar outro cabo e outra porta SATA antes de condenar o SSD; atributos de saúde (SMART) e logs ajudam"
    ],
    "testes_diagnosticos": [
      {
        "teste": "Ler os atributos SMART/saúde do SSD",
        "ferramentas": [
          "software de SMART"
        ],
        "nivel_exigido": "usuario"
      },
      {
        "teste": "Trocar cabo e porta SATA",
        "ferramentas": [
          "cabo de teste"
        ],
        "nivel_exigido": "tecnico"
      },
      {
        "teste": "Testar o SSD em outro computador",
        "ferramentas": [
          "computador de teste"
        ],
        "nivel_exigido": "tecnico"
      }
    ],
    "manutencao": {
      "cuidados_tecnicos": [
        "fazer backup antes de qualquer teste; com sinais de falha, priorizar a cópia dos dados",
        "SSD com falha pode perder dados sem aviso"
      ],
      "possiveis_solucoes": [
        "substituir por SSD de capacidade igual ou maior",
        "clonar ou reinstalar o sistema"
      ],
      "criterios_substituicao": [
        "SMART crítico ou erros recorrentes",
        "disco não detectado de forma persistente"
      ]
    },
    "compatibilidade": {
      "tipos_equipamento": [
        "notebook",
        "desktop"
      ],
      "fabricantes_compativeis": [],
      "modelos_compativeis": [],
      "interfaces_padroes_requeridos": [
        "SATA"
      ],
      "restricoes": [
        "o equipamento deve ter baia/porta SATA de 2,5\" ou adaptador",
        "altura (7 mm / 9,5 mm) pode importar em alguns notebooks"
      ],
      "observacoes": "Verificar o part number e o modelo exato do equipamento antes da compra.",
      "status_verificacao": "requer_verificacao_por_modelo"
    },
    "termos_sinonimos": [
      "SSD",
      "unidade de estado sólido",
      "disco sólido"
    ],
    "componentes_relacionados": [
      {
        "peca_id": "PEC-0050",
        "relacao": "cabo SATA de dados"
      },
      {
        "peca_id": "PEC-0046",
        "relacao": "HD de 2,5\" que o SSD costuma substituir"
      },
      {
        "peca_id": "PEC-0008",
        "relacao": "placa-mãe com portas SATA"
      }
    ],
    "palavras_chave": [
      "ssd sata 2,5\"",
      "ssd",
      "ssd sata",
      "unidade de estado sólido",
      "unidade de estado solido",
      "disco ssd",
      "computador lento",
      "disco não reconhecido",
      "disco nao reconhecido",
      "windows não inicia",
      "windows nao inicia",
      "tela azul disco",
      "upgrade ssd",
      "disco sólido",
      "disco solido",
      "travamentos ao gravar",
      "tela azul ao acessar o disco",
      "arquivos corrompidos"
    ],
    "referencias_relacionais": {
      "correspondencia_tipo_peca": "SSD 240GB",
      "ids_peca": [],
      "ids_orcamento": []
    },
    "integracao_projeto": {
      "componente_afetado": "ssd"
    },
    "rastreabilidade": {
      "data_criacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "data_atualizacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "origem_informacoes": [
        "pesquisa_web",
        "conhecimento_tecnico_geral",
        "anexos_do_projeto"
      ],
      "classificacao_informacoes": {
        "identificacao": "inferencia_tecnica",
        "especificacoes_tecnicas": "inferencia_tecnica",
        "sintomas_e_falhas": "fonte_externa",
        "diagnostico_e_manutencao": "inferencia_tecnica",
        "compatibilidade": "nao_verificada",
        "referencias_relacionais": "inferencia_tecnica"
      },
      "fontes_referencia": [
        {
          "id": "F05",
          "titulo": "Backblaze: Drive Stats for Q1 2021",
          "url": "https://www.backblaze.com/blog/backblaze-hard-drive-stats-q1-2021/"
        },
        {
          "id": "F06",
          "titulo": "Tom's Hardware: Backblaze data on SSD vs HDD failure rates",
          "url": "https://www.tomshardware.com/news/ssds-fail-almost-as-often-as-hard-drives-backblaze"
        },
        {
          "id": "F07",
          "titulo": "Western Digital Support: S.M.A.R.T. attributes for predicting HDD failure",
          "url": "https://support.wdc.com/knowledgebase/answer.aspx?ID=1087"
        },
        {
          "id": "ANX01",
          "titulo": "Anexo do projeto: Anotações_para_o_Banco_de_Dados_No-SQL.pdf",
          "url": null
        }
      ],
      "nivel_confianca": "media",
      "observacoes": null
    }
  },
  {
    "peca_id": "PEC-0045",
    "nome": "SSD NVMe M.2",
    "nomes_alternativos": [
      "ssd m.2",
      "ssd nvme",
      "nvme",
      "ssd pcie"
    ],
    "categoria_principal": {
      "categoria_id": "CAT-09",
      "nome": "Armazenamento e memória"
    },
    "categorias_secundarias": [
      {
        "categoria_id": "CAT-03",
        "nome": "Portas, conectores e comunicação"
      }
    ],
    "descricao": "Unidade de estado sólido em formato M.2 com interface NVMe sobre PCIe, instalada diretamente em slot da placa-mãe.",
    "tipo_componente": "armazenamento_ssd",
    "fabricante": null,
    "part_numbers": [],
    "especificacoes_tecnicas": {
      "tecnologia": "memória flash NAND com controlador NVMe",
      "interfaces_conectores": [
        "slot M.2 Key M (PCIe)"
      ],
      "padroes_suportados": [
        "NVMe sobre PCIe",
        "M.2 Key M"
      ],
      "dimensoes": "formato comum 2280 (22 x 80 mm); também 2230, 2242, 2260 e 22110",
      "atributos_especificos": {
        "observacao_especificacao": "SSDs M.2 SATA usam chaveamento B+M e não são equivalentes a NVMe; conferir o slot"
      }
    },
    "sintomas_associados": [
      "computador lento",
      "ssd não aparece na bios",
      "windows não inicia",
      "tela azul",
      "travamentos ao copiar arquivos",
      "disco some"
    ],
    "falhas_comuns": [
      "falha do controlador",
      "desgaste das células flash",
      "superaquecimento (throttling)",
      "slot sem contato"
    ],
    "causas_possiveis": [
      "desgaste",
      "calor",
      "assentamento incorreto no slot",
      "falha de firmware"
    ],
    "diferenciacao_falhas": [
      "SSD que some por instantes sugere contato do slot ou superaquecimento; SSD ausente de forma permanente sugere falha do SSD ou do slot"
    ],
    "testes_diagnosticos": [
      {
        "teste": "Verificar se o SSD é listado na BIOS e no sistema",
        "ferramentas": [
          "BIOS",
          "Windows"
        ],
        "nivel_exigido": "usuario"
      },
      {
        "teste": "Ler atributos SMART/saúde",
        "ferramentas": [
          "software de SMART"
        ],
        "nivel_exigido": "usuario"
      },
      {
        "teste": "Reassentar no slot e testar em outro slot ou computador",
        "ferramentas": [
          "computador de teste"
        ],
        "nivel_exigido": "tecnico"
      }
    ],
    "manutencao": {
      "cuidados_tecnicos": [
        "fazer backup antes de qualquer teste; com sinais de falha, priorizar a cópia dos dados",
        "dissipador/pad do SSD deve ser recolocado corretamente"
      ],
      "possiveis_solucoes": [
        "reassentar",
        "substituir por SSD NVMe compatível com o slot",
        "clonar ou reinstalar o sistema"
      ],
      "criterios_substituicao": [
        "falha persistente após teste em outro slot",
        "SMART crítico"
      ]
    },
    "compatibilidade": {
      "tipos_equipamento": [
        "notebook",
        "desktop"
      ],
      "fabricantes_compativeis": [],
      "modelos_compativeis": [],
      "interfaces_padroes_requeridos": [
        "M.2 Key M"
      ],
      "restricoes": [
        "o slot deve aceitar NVMe (Key M); alguns slots são apenas SATA",
        "o comprimento (2230/2242/2280) deve caber no equipamento"
      ],
      "observacoes": "Verificar o part number e o modelo exato do equipamento antes da compra.",
      "status_verificacao": "requer_verificacao_por_modelo"
    },
    "termos_sinonimos": [
      "NVMe",
      "M.2",
      "SSD PCIe"
    ],
    "componentes_relacionados": [
      {
        "peca_id": "PEC-0008",
        "relacao": "placa-mãe de desktop"
      },
      {
        "peca_id": "PEC-0007",
        "relacao": "placa-mãe de notebook"
      },
      {
        "peca_id": "PEC-0044",
        "relacao": "SSD SATA como alternativa"
      }
    ],
    "palavras_chave": [
      "ssd nvme m.2",
      "ssd m.2",
      "ssd nvme",
      "nvme",
      "ssd pcie",
      "ssd sumiu",
      "computador lento",
      "ssd não aparece",
      "ssd nao aparece",
      "m.2",
      "ssd não aparece na bios",
      "ssd nao aparece na bios",
      "windows não inicia",
      "windows nao inicia",
      "tela azul",
      "travamentos ao copiar arquivos",
      "disco some"
    ],
    "referencias_relacionais": {
      "correspondencia_tipo_peca": "SSD 240GB",
      "ids_peca": [],
      "ids_orcamento": []
    },
    "integracao_projeto": {
      "componente_afetado": "ssd"
    },
    "rastreabilidade": {
      "data_criacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "data_atualizacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "origem_informacoes": [
        "pesquisa_web",
        "conhecimento_tecnico_geral",
        "anexos_do_projeto"
      ],
      "classificacao_informacoes": {
        "identificacao": "inferencia_tecnica",
        "especificacoes_tecnicas": "fonte_externa",
        "sintomas_e_falhas": "fonte_externa",
        "diagnostico_e_manutencao": "inferencia_tecnica",
        "compatibilidade": "nao_verificada",
        "referencias_relacionais": "inferencia_tecnica"
      },
      "fontes_referencia": [
        {
          "id": "F05",
          "titulo": "Backblaze: Drive Stats for Q1 2021",
          "url": "https://www.backblaze.com/blog/backblaze-hard-drive-stats-q1-2021/"
        },
        {
          "id": "F06",
          "titulo": "Tom's Hardware: Backblaze data on SSD vs HDD failure rates",
          "url": "https://www.tomshardware.com/news/ssds-fail-almost-as-often-as-hard-drives-backblaze"
        },
        {
          "id": "F07",
          "titulo": "Western Digital Support: S.M.A.R.T. attributes for predicting HDD failure",
          "url": "https://support.wdc.com/knowledgebase/answer.aspx?ID=1087"
        },
        {
          "id": "F08",
          "titulo": "Western Digital Support: M.2 form factor and keying",
          "url": "https://support.wdc.com/knowledgebase/answer.aspx?ID=15035"
        },
        {
          "id": "F09",
          "titulo": "I-PEX: What is M.2?",
          "url": "https://www.i-pex.com/library/article/what_is_m2"
        },
        {
          "id": "ANX01",
          "titulo": "Anexo do projeto: Anotações_para_o_Banco_de_Dados_No-SQL.pdf",
          "url": null
        }
      ],
      "nivel_confianca": "media",
      "observacoes": null
    }
  },
  {
    "peca_id": "PEC-0046",
    "nome": "HD (disco rígido) 2,5\" SATA para notebook",
    "nomes_alternativos": [
      "hd do notebook",
      "disco rígido 2.5",
      "hdd notebook",
      "disco do notebook"
    ],
    "categoria_principal": {
      "categoria_id": "CAT-09",
      "nome": "Armazenamento e memória"
    },
    "categorias_secundarias": [],
    "descricao": "Disco rígido magnético de 2,5\" usado em notebooks, com pratos giratórios e cabeças de leitura.",
    "tipo_componente": "armazenamento_hdd",
    "fabricante": null,
    "part_numbers": [],
    "especificacoes_tecnicas": {
      "tecnologia": "disco rígido magnético (HDD)",
      "interfaces_conectores": [
        "SATA"
      ],
      "padroes_suportados": [
        "SATA"
      ],
      "dimensoes": "2,5 polegadas",
      "atributos_especificos": {
        "observacao_especificacao": "capacidade e altura variam por modelo"
      }
    },
    "sintomas_associados": [
      "barulho de clique",
      "computador lento",
      "travamentos",
      "windows não inicia",
      "disco não detectado",
      "setores defeituosos",
      "tela azul"
    ],
    "falhas_comuns": [
      "setores defeituosos (realocados ou pendentes)",
      "falha mecânica de cabeça ou motor",
      "falha da controladora"
    ],
    "causas_possiveis": [
      "impacto com o disco em funcionamento",
      "desgaste",
      "calor",
      "falha de energia"
    ],
    "diferenciacao_falhas": [
      "SMART com setores realocados/pendentes crescentes indica degradação; disco não detectado com clique indica falha mecânica; sem detecção e sem ruído pode ser cabo, porta ou controladora"
    ],
    "testes_diagnosticos": [
      {
        "teste": "Ler atributos SMART (setores realocados e pendentes)",
        "ferramentas": [
          "software de SMART"
        ],
        "nivel_exigido": "usuario"
      },
      {
        "teste": "Escutar ruídos anormais (cliques, arranhões) com o equipamento desligado de outras fontes de ruído",
        "ferramentas": [
          "inspeção auditiva"
        ],
        "nivel_exigido": "usuario"
      },
      {
        "teste": "Testar cabo, porta e outro computador",
        "ferramentas": [
          "computador de teste"
        ],
        "nivel_exigido": "tecnico"
      }
    ],
    "manutencao": {
      "cuidados_tecnicos": [
        "fazer backup antes de qualquer teste; com sinais de falha, priorizar a cópia dos dados",
        "não abrir o disco (exige ambiente limpo especializado)",
        "não ligar repetidamente um disco com clique"
      ],
      "possiveis_solucoes": [
        "substituir por SSD ou HD novo e restaurar os dados",
        "encaminhar para recuperação de dados em caso de falha mecânica"
      ],
      "criterios_substituicao": [
        "setores defeituosos crescentes",
        "falha mecânica",
        "disco não detectado de forma persistente"
      ]
    },
    "compatibilidade": {
      "tipos_equipamento": [
        "notebook"
      ],
      "fabricantes_compativeis": [],
      "modelos_compativeis": [],
      "interfaces_padroes_requeridos": [
        "SATA"
      ],
      "restricoes": [
        "altura (7/9,5 mm) deve caber na baia",
        "interface SATA (modelos IDE antigos são incompatíveis)"
      ],
      "observacoes": "Verificar o part number e o modelo exato do equipamento antes da compra.",
      "status_verificacao": "requer_verificacao_por_modelo"
    },
    "termos_sinonimos": [
      "HDD",
      "disco rígido",
      "winchester"
    ],
    "componentes_relacionados": [
      {
        "peca_id": "PEC-0044",
        "relacao": "SSD que costuma substituí-lo"
      },
      {
        "peca_id": "PEC-0050",
        "relacao": "cabo SATA de dados"
      },
      {
        "peca_id": "PEC-0007",
        "relacao": "placa-mãe de notebook"
      }
    ],
    "palavras_chave": [
      "hd",
      "hd do notebook",
      "disco rígido 2.5",
      "disco rigido 2.5",
      "hdd notebook",
      "disco do notebook",
      "disco rígido",
      "disco rigido",
      "barulho no hd",
      "hd clicando",
      "hd não reconhecido",
      "hd nao reconhecido",
      "setor defeituoso",
      "computador lento",
      "hd com defeito",
      "hdd",
      "winchester",
      "barulho de clique",
      "travamentos",
      "windows não inicia",
      "windows nao inicia",
      "disco não detectado",
      "disco nao detectado",
      "setores defeituosos",
      "tela azul"
    ],
    "referencias_relacionais": {
      "correspondencia_tipo_peca": null,
      "ids_peca": [],
      "ids_orcamento": []
    },
    "integracao_projeto": {
      "componente_afetado": "hd"
    },
    "rastreabilidade": {
      "data_criacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "data_atualizacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "origem_informacoes": [
        "pesquisa_web",
        "conhecimento_tecnico_geral",
        "anexos_do_projeto"
      ],
      "classificacao_informacoes": {
        "identificacao": "inferencia_tecnica",
        "especificacoes_tecnicas": "inferencia_tecnica",
        "sintomas_e_falhas": "fonte_externa",
        "diagnostico_e_manutencao": "fonte_externa",
        "compatibilidade": "nao_verificada",
        "referencias_relacionais": "verificada_nos_anexos"
      },
      "fontes_referencia": [
        {
          "id": "F01",
          "titulo": "Gartner: notebooks prone to hardware failure (CIO.com, 2006)",
          "url": "https://www.cio.com/article/258978/laptop-computers-gartner-notebook-pcs-prone-to-hardware-failure.html"
        },
        {
          "id": "F02",
          "titulo": "Report: PCs Getting More Reliable — benchmark Gartner (TechNewsWorld)",
          "url": "https://technewsworld.com/?p=79558"
        },
        {
          "id": "F04",
          "titulo": "Dynabook / J. Gold Associates: Old Laptops Can Put Business at Risk",
          "url": "https://us.dynabook.com/content/pc/b2c/downloads/tech-brief-pdfs/Old-Laptops-Can-Put-Business-at-Risk.pdf"
        },
        {
          "id": "F05",
          "titulo": "Backblaze: Drive Stats for Q1 2021",
          "url": "https://www.backblaze.com/blog/backblaze-hard-drive-stats-q1-2021/"
        },
        {
          "id": "F07",
          "titulo": "Western Digital Support: S.M.A.R.T. attributes for predicting HDD failure",
          "url": "https://support.wdc.com/knowledgebase/answer.aspx?ID=1087"
        },
        {
          "id": "ANX01",
          "titulo": "Anexo do projeto: Anotações_para_o_Banco_de_Dados_No-SQL.pdf",
          "url": null
        }
      ],
      "nivel_confianca": "media",
      "observacoes": null
    }
  },
  {
    "peca_id": "PEC-0047",
    "nome": "HD (disco rígido) 3,5\" SATA para desktop",
    "nomes_alternativos": [
      "hd do computador",
      "disco rígido 3.5",
      "hdd desktop",
      "hd de pc"
    ],
    "categoria_principal": {
      "categoria_id": "CAT-09",
      "nome": "Armazenamento e memória"
    },
    "categorias_secundarias": [],
    "descricao": "Disco rígido magnético de 3,5\" usado em desktops, com pratos giratórios e alimentação SATA.",
    "tipo_componente": "armazenamento_hdd",
    "fabricante": null,
    "part_numbers": [],
    "especificacoes_tecnicas": {
      "tecnologia": "disco rígido magnético (HDD)",
      "interfaces_conectores": [
        "SATA (dados) e alimentação SATA"
      ],
      "padroes_suportados": [
        "SATA"
      ],
      "dimensoes": "3,5 polegadas",
      "atributos_especificos": {
        "observacao_especificacao": "capacidade e velocidade de rotação variam por modelo"
      }
    },
    "sintomas_associados": [
      "barulho de clique",
      "computador lento",
      "travamentos",
      "windows não inicia",
      "hd não detectado",
      "setores defeituosos",
      "tela azul"
    ],
    "falhas_comuns": [
      "setores defeituosos",
      "falha mecânica",
      "falha da controladora"
    ],
    "causas_possiveis": [
      "desgaste",
      "calor",
      "impacto",
      "falha de energia ou da fonte"
    ],
    "diferenciacao_falhas": [
      "SMART com setores realocados/pendentes crescentes indica degradação; sem detecção e sem ruído pode ser cabo, porta ou alimentação"
    ],
    "testes_diagnosticos": [
      {
        "teste": "Ler atributos SMART",
        "ferramentas": [
          "software de SMART"
        ],
        "nivel_exigido": "usuario"
      },
      {
        "teste": "Trocar cabo SATA, porta e conector de alimentação",
        "ferramentas": [
          "cabo de teste"
        ],
        "nivel_exigido": "tecnico"
      },
      {
        "teste": "Testar o disco em outro computador",
        "ferramentas": [
          "computador de teste"
        ],
        "nivel_exigido": "tecnico"
      }
    ],
    "manutencao": {
      "cuidados_tecnicos": [
        "fazer backup antes de qualquer teste; com sinais de falha, priorizar a cópia dos dados",
        "não abrir o disco"
      ],
      "possiveis_solucoes": [
        "substituir por SSD ou HD novo e restaurar os dados",
        "recuperação de dados em caso de falha mecânica"
      ],
      "criterios_substituicao": [
        "setores defeituosos crescentes",
        "falha mecânica"
      ]
    },
    "compatibilidade": {
      "tipos_equipamento": [
        "desktop"
      ],
      "fabricantes_compativeis": [],
      "modelos_compativeis": [],
      "interfaces_padroes_requeridos": [
        "SATA"
      ],
      "restricoes": [
        "baia de 3,5\" e conexões SATA de dados e alimentação"
      ],
      "observacoes": "Verificar o part number e o modelo exato do equipamento antes da compra.",
      "status_verificacao": "requer_verificacao_por_modelo"
    },
    "termos_sinonimos": [
      "HDD",
      "disco rígido",
      "winchester"
    ],
    "componentes_relacionados": [
      {
        "peca_id": "PEC-0044",
        "relacao": "SSD como substituição"
      },
      {
        "peca_id": "PEC-0050",
        "relacao": "cabo SATA de dados"
      },
      {
        "peca_id": "PEC-0003",
        "relacao": "fonte que alimenta o disco"
      }
    ],
    "palavras_chave": [
      "hd",
      "hd do computador",
      "disco rígido 3.5",
      "disco rigido 3.5",
      "hdd desktop",
      "hd de pc",
      "hd do pc",
      "disco rígido",
      "disco rigido",
      "hd clicando",
      "hd não reconhecido",
      "hd nao reconhecido",
      "setor defeituoso",
      "computador lento",
      "hd com defeito",
      "hdd",
      "winchester",
      "barulho de clique",
      "travamentos",
      "windows não inicia",
      "windows nao inicia",
      "hd não detectado",
      "hd nao detectado",
      "setores defeituosos",
      "tela azul"
    ],
    "referencias_relacionais": {
      "correspondencia_tipo_peca": null,
      "ids_peca": [],
      "ids_orcamento": []
    },
    "integracao_projeto": {
      "componente_afetado": "hd"
    },
    "rastreabilidade": {
      "data_criacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "data_atualizacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "origem_informacoes": [
        "pesquisa_web",
        "conhecimento_tecnico_geral",
        "anexos_do_projeto"
      ],
      "classificacao_informacoes": {
        "identificacao": "inferencia_tecnica",
        "especificacoes_tecnicas": "inferencia_tecnica",
        "sintomas_e_falhas": "fonte_externa",
        "diagnostico_e_manutencao": "fonte_externa",
        "compatibilidade": "nao_verificada",
        "referencias_relacionais": "verificada_nos_anexos"
      },
      "fontes_referencia": [
        {
          "id": "F01",
          "titulo": "Gartner: notebooks prone to hardware failure (CIO.com, 2006)",
          "url": "https://www.cio.com/article/258978/laptop-computers-gartner-notebook-pcs-prone-to-hardware-failure.html"
        },
        {
          "id": "F02",
          "titulo": "Report: PCs Getting More Reliable — benchmark Gartner (TechNewsWorld)",
          "url": "https://technewsworld.com/?p=79558"
        },
        {
          "id": "F05",
          "titulo": "Backblaze: Drive Stats for Q1 2021",
          "url": "https://www.backblaze.com/blog/backblaze-hard-drive-stats-q1-2021/"
        },
        {
          "id": "F07",
          "titulo": "Western Digital Support: S.M.A.R.T. attributes for predicting HDD failure",
          "url": "https://support.wdc.com/knowledgebase/answer.aspx?ID=1087"
        },
        {
          "id": "ANX01",
          "titulo": "Anexo do projeto: Anotações_para_o_Banco_de_Dados_No-SQL.pdf",
          "url": null
        }
      ],
      "nivel_confianca": "media",
      "observacoes": null
    }
  },
  {
    "peca_id": "PEC-0048",
    "nome": "Memória RAM SO-DIMM DDR4 (notebook)",
    "nomes_alternativos": [
      "memória do notebook",
      "pente de memória",
      "ram notebook",
      "so-dimm"
    ],
    "categoria_principal": {
      "categoria_id": "CAT-09",
      "nome": "Armazenamento e memória"
    },
    "categorias_secundarias": [],
    "descricao": "Módulo de memória de acesso aleatório no formato SO-DIMM, usado em notebooks, mini PCs e similares.",
    "tipo_componente": "memoria_ram",
    "fabricante": null,
    "part_numbers": [],
    "especificacoes_tecnicas": {
      "tecnologia": "memória DRAM DDR4 em módulo SO-DIMM",
      "interfaces_conectores": [
        "slot SO-DIMM de 260 pinos"
      ],
      "padroes_suportados": [
        "DDR4 (JEDEC)"
      ],
      "tensao_nominal": "1,2 V",
      "atributos_especificos": {
        "velocidades_comuns_mt_s": [
          2133,
          2400,
          2666,
          3200
        ],
        "capacidades_comuns_gb": [
          4,
          8,
          16,
          32
        ],
        "observacao_especificacao": "DDR3, DDR4 e DDR5 não são compatíveis entre si; conferir o suportado pela placa"
      }
    },
    "sintomas_associados": [
      "tela azul de memória",
      "reinicia sozinho",
      "não liga com beeps",
      "memória não reconhecida",
      "travamentos",
      "erros aleatórios",
      "quantidade de ram menor que a instalada"
    ],
    "falhas_comuns": [
      "erros de memória",
      "contatos oxidados",
      "módulo incompatível com a placa"
    ],
    "causas_possiveis": [
      "falha do chip",
      "mau contato no slot",
      "incompatibilidade de velocidade ou tensão",
      "calor"
    ],
    "diferenciacao_falhas": [
      "falhas que mudam ao trocar o módulo de slot indicam slot ou contato; erros que acompanham o módulo indicam memória"
    ],
    "testes_diagnosticos": [
      {
        "teste": "Executar teste de memória por pelo menos um ciclo completo",
        "ferramentas": [
          "ferramenta de teste de memória"
        ],
        "nivel_exigido": "usuario"
      },
      {
        "teste": "Testar módulos individualmente e em slots diferentes",
        "ferramentas": [
          "módulos de teste"
        ],
        "nivel_exigido": "tecnico"
      },
      {
        "teste": "Limpar contatos dourados com borracha macia ou álcool isopropílico (equipamento desligado)",
        "ferramentas": [
          "álcool isopropílico"
        ],
        "nivel_exigido": "tecnico"
      }
    ],
    "manutencao": {
      "cuidados_tecnicos": [
        "desligar e desconectar bateria e carregador antes de trocar",
        "proteção antiestática",
        "não forçar o encaixe; a posição do entalhe é única"
      ],
      "possiveis_solucoes": [
        "reassentar o módulo",
        "substituir por módulo compatível com o tipo (DDR4) e a velocidade suportada"
      ],
      "criterios_substituicao": [
        "erros de memória persistentes em teste",
        "módulo não detectado em nenhum slot"
      ]
    },
    "compatibilidade": {
      "tipos_equipamento": [
        "notebook"
      ],
      "fabricantes_compativeis": [],
      "modelos_compativeis": [],
      "interfaces_padroes_requeridos": [
        "SO-DIMM 260 pinos"
      ],
      "restricoes": [
        "a placa deve suportar DDR4 SO-DIMM (260 pinos)",
        "memórias DDR3/DDR5 e UniDIMM têm entalhes e pinagem diferentes",
        "capacidade máxima e velocidade dependem da placa e do processador"
      ],
      "observacoes": "Verificar o part number e o modelo exato do equipamento antes da compra.",
      "status_verificacao": "requer_verificacao_por_modelo"
    },
    "termos_sinonimos": [
      "RAM",
      "pente de memória",
      "SODIMM",
      "memória DDR4"
    ],
    "componentes_relacionados": [
      {
        "peca_id": "PEC-0007",
        "relacao": "placa-mãe de notebook"
      },
      {
        "peca_id": "PEC-0049",
        "relacao": "versão desktop da memória"
      }
    ],
    "palavras_chave": [
      "memória ram so-dimm ddr4",
      "memoria ram so-dimm ddr4",
      "memória do notebook",
      "memoria do notebook",
      "pente de memória",
      "pente de memoria",
      "ram notebook",
      "so-dimm",
      "memória ram",
      "memoria ram",
      "ram",
      "ddr4",
      "tela azul memória",
      "tela azul memoria",
      "memtest",
      "upgrade de memória",
      "upgrade de memoria",
      "sodimm",
      "memória ddr4",
      "memoria ddr4",
      "tela azul de memória",
      "tela azul de memoria",
      "reinicia sozinho",
      "não liga com beeps",
      "nao liga com beeps",
      "memória não reconhecida",
      "memoria nao reconhecida",
      "travamentos",
      "erros aleatórios",
      "erros aleatorios",
      "quantidade de ram menor que a instalada"
    ],
    "referencias_relacionais": {
      "correspondencia_tipo_peca": "Memoria RAM 8GB",
      "ids_peca": [],
      "ids_orcamento": []
    },
    "integracao_projeto": {
      "componente_afetado": "memoria"
    },
    "rastreabilidade": {
      "data_criacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "data_atualizacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "origem_informacoes": [
        "pesquisa_web",
        "conhecimento_tecnico_geral",
        "anexos_do_projeto"
      ],
      "classificacao_informacoes": {
        "identificacao": "inferencia_tecnica",
        "especificacoes_tecnicas": "fonte_externa",
        "sintomas_e_falhas": "inferencia_tecnica",
        "diagnostico_e_manutencao": "inferencia_tecnica",
        "compatibilidade": "nao_verificada",
        "referencias_relacionais": "inferencia_tecnica"
      },
      "fontes_referencia": [
        {
          "id": "F10",
          "titulo": "Wikipedia: DIMM (contagem de pinos e incompatibilidade entre gerações DDR)",
          "url": "https://Www.wikipedia.org/wiki/DIMM"
        },
        {
          "id": "F36",
          "titulo": "Dell: DDR4 RAM (DIMM de 288 pinos x SO-DIMM de 260 pinos)",
          "url": "https://www.dell.com/en-us/shopping/ddr4-2400-ram"
        },
        {
          "id": "ANX01",
          "titulo": "Anexo do projeto: Anotações_para_o_Banco_de_Dados_No-SQL.pdf",
          "url": null
        }
      ],
      "nivel_confianca": "media",
      "observacoes": null
    }
  },
  {
    "peca_id": "PEC-0049",
    "nome": "Memória RAM DIMM DDR4 (desktop)",
    "nomes_alternativos": [
      "memória do computador",
      "pente de memória",
      "ram desktop",
      "dimm"
    ],
    "categoria_principal": {
      "categoria_id": "CAT-09",
      "nome": "Armazenamento e memória"
    },
    "categorias_secundarias": [],
    "descricao": "Módulo de memória DIMM para desktops, instalado nos slots de memória da placa-mãe.",
    "tipo_componente": "memoria_ram",
    "fabricante": null,
    "part_numbers": [],
    "especificacoes_tecnicas": {
      "tecnologia": "memória DRAM DDR4 em módulo DIMM",
      "interfaces_conectores": [
        "slot DIMM de 288 pinos"
      ],
      "padroes_suportados": [
        "DDR4 (JEDEC)"
      ],
      "tensao_nominal": "1,2 V (conforme padrão; perfis de overclock podem usar mais)",
      "atributos_especificos": {
        "velocidades_comuns_mt_s": [
          2133,
          2400,
          2666,
          3200
        ],
        "observacao_especificacao": "DDR3, DDR4 e DDR5 não são compatíveis entre si"
      }
    },
    "sintomas_associados": [
      "tela azul de memória",
      "reinicia sozinho",
      "não liga com beeps",
      "memória não reconhecida",
      "travamentos",
      "erros aleatórios"
    ],
    "falhas_comuns": [
      "erros de memória",
      "contatos oxidados",
      "módulo incompatível"
    ],
    "causas_possiveis": [
      "falha do chip",
      "mau contato",
      "incompatibilidade",
      "calor"
    ],
    "diferenciacao_falhas": [
      "falhas que acompanham o módulo indicam memória; que mudam com o slot indicam slot ou contato"
    ],
    "testes_diagnosticos": [
      {
        "teste": "Executar teste de memória por pelo menos um ciclo completo",
        "ferramentas": [
          "ferramenta de teste de memória"
        ],
        "nivel_exigido": "usuario"
      },
      {
        "teste": "Testar módulos individualmente e em slots diferentes",
        "ferramentas": [
          "módulos de teste"
        ],
        "nivel_exigido": "tecnico"
      }
    ],
    "manutencao": {
      "cuidados_tecnicos": [
        "desligar e desconectar a fonte antes de trocar",
        "proteção antiestática"
      ],
      "possiveis_solucoes": [
        "reassentar o módulo",
        "substituir por módulo DDR4 compatível"
      ],
      "criterios_substituicao": [
        "erros persistentes em teste",
        "módulo não detectado"
      ]
    },
    "compatibilidade": {
      "tipos_equipamento": [
        "desktop"
      ],
      "fabricantes_compativeis": [],
      "modelos_compativeis": [],
      "interfaces_padroes_requeridos": [
        "DIMM 288 pinos"
      ],
      "restricoes": [
        "a placa deve suportar DDR4 DIMM (288 pinos)",
        "velocidade, capacidade e perfis dependem da placa e da CPU"
      ],
      "observacoes": "Verificar o part number e o modelo exato do equipamento antes da compra.",
      "status_verificacao": "requer_verificacao_por_modelo"
    },
    "termos_sinonimos": [
      "RAM",
      "pente de memória",
      "DIMM"
    ],
    "componentes_relacionados": [
      {
        "peca_id": "PEC-0008",
        "relacao": "placa-mãe de desktop"
      },
      {
        "peca_id": "PEC-0048",
        "relacao": "versão notebook da memória"
      }
    ],
    "palavras_chave": [
      "memória ram dimm ddr4",
      "memoria ram dimm ddr4",
      "memória do computador",
      "memoria do computador",
      "pente de memória",
      "pente de memoria",
      "ram desktop",
      "dimm",
      "memória ram",
      "memoria ram",
      "ddr4",
      "memtest",
      "tela azul memória",
      "tela azul memoria",
      "upgrade de memória",
      "upgrade de memoria",
      "ram",
      "tela azul de memória",
      "tela azul de memoria",
      "reinicia sozinho",
      "não liga com beeps",
      "nao liga com beeps",
      "memória não reconhecida",
      "memoria nao reconhecida",
      "travamentos",
      "erros aleatórios",
      "erros aleatorios"
    ],
    "referencias_relacionais": {
      "correspondencia_tipo_peca": "Memoria RAM 8GB",
      "ids_peca": [],
      "ids_orcamento": []
    },
    "integracao_projeto": {
      "componente_afetado": "memoria"
    },
    "rastreabilidade": {
      "data_criacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "data_atualizacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "origem_informacoes": [
        "pesquisa_web",
        "conhecimento_tecnico_geral",
        "anexos_do_projeto"
      ],
      "classificacao_informacoes": {
        "identificacao": "inferencia_tecnica",
        "especificacoes_tecnicas": "fonte_externa",
        "sintomas_e_falhas": "inferencia_tecnica",
        "diagnostico_e_manutencao": "inferencia_tecnica",
        "compatibilidade": "nao_verificada",
        "referencias_relacionais": "inferencia_tecnica"
      },
      "fontes_referencia": [
        {
          "id": "F10",
          "titulo": "Wikipedia: DIMM (contagem de pinos e incompatibilidade entre gerações DDR)",
          "url": "https://Www.wikipedia.org/wiki/DIMM"
        },
        {
          "id": "F36",
          "titulo": "Dell: DDR4 RAM (DIMM de 288 pinos x SO-DIMM de 260 pinos)",
          "url": "https://www.dell.com/en-us/shopping/ddr4-2400-ram"
        },
        {
          "id": "ANX01",
          "titulo": "Anexo do projeto: Anotações_para_o_Banco_de_Dados_No-SQL.pdf",
          "url": null
        }
      ],
      "nivel_confianca": "media",
      "observacoes": null
    }
  },
  {
    "peca_id": "PEC-0050",
    "nome": "Cabo SATA de dados",
    "nomes_alternativos": [
      "cabo sata",
      "cabo do hd",
      "cabo de dados sata",
      "flat sata"
    ],
    "categoria_principal": {
      "categoria_id": "CAT-09",
      "nome": "Armazenamento e memória"
    },
    "categorias_secundarias": [
      {
        "categoria_id": "CAT-03",
        "nome": "Portas, conectores e comunicação"
      }
    ],
    "descricao": "Cabo que liga HD, SSD ou unidade óptica SATA à placa-mãe para transferência de dados.",
    "tipo_componente": "cabo_dados",
    "fabricante": null,
    "part_numbers": [],
    "especificacoes_tecnicas": {
      "tecnologia": "cabo de dados Serial ATA",
      "interfaces_conectores": [
        "conectores SATA de dados de 7 pinos"
      ],
      "padroes_suportados": [
        "Serial ATA"
      ],
      "atributos_especificos": {
        "observacao_especificacao": "conectores retos ou em ângulo (90°) e com ou sem trava"
      }
    },
    "sintomas_associados": [
      "hd não detectado",
      "desconexões do hd ou ssd",
      "erros de leitura intermitentes",
      "lentidão intermitente",
      "travamentos ao acessar o disco"
    ],
    "falhas_comuns": [
      "cabo mal encaixado",
      "condutores ou conectores danificados"
    ],
    "causas_possiveis": [
      "manuseio",
      "desgaste",
      "dobras"
    ],
    "diferenciacao_falhas": [
      "disco que aparece e some, sem SMART alterado, favorece cabo ou conexão; SMART com erros favorece o próprio disco"
    ],
    "testes_diagnosticos": [
      {
        "teste": "Reassentar e trocar o cabo por outro de teste",
        "ferramentas": [
          "cabo de teste"
        ],
        "nivel_exigido": "usuario"
      },
      {
        "teste": "Testar em outra porta SATA da placa-mãe",
        "ferramentas": [
          "inspeção visual"
        ],
        "nivel_exigido": "usuario"
      }
    ],
    "manutencao": {
      "cuidados_tecnicos": [
        "desligar e desconectar a fonte antes de trocar",
        "não dobrar o cabo em ângulos agudos"
      ],
      "possiveis_solucoes": [
        "substituir o cabo"
      ],
      "criterios_substituicao": [
        "cabo com falha confirmada por troca de teste"
      ]
    },
    "compatibilidade": {
      "tipos_equipamento": [
        "desktop"
      ],
      "fabricantes_compativeis": [],
      "modelos_compativeis": [],
      "interfaces_padroes_requeridos": [
        "SATA 7 pinos"
      ],
      "restricoes": [
        "conectores em ângulo podem ser necessários conforme a baia e o gabinete"
      ],
      "observacoes": "Verificar o part number e o modelo exato do equipamento antes da compra.",
      "status_verificacao": "requer_verificacao_por_modelo"
    },
    "termos_sinonimos": [
      "SATA",
      "cabo de HD",
      "cabo de dados"
    ],
    "componentes_relacionados": [
      {
        "peca_id": "PEC-0044",
        "relacao": "SSD SATA"
      },
      {
        "peca_id": "PEC-0047",
        "relacao": "HD de desktop"
      },
      {
        "peca_id": "PEC-0027",
        "relacao": "unidade óptica"
      }
    ],
    "palavras_chave": [
      "cabo sata de dados",
      "cabo sata",
      "cabo do hd",
      "cabo de dados sata",
      "flat sata",
      "hd some",
      "disco não detectado",
      "disco nao detectado",
      "cabo de dados",
      "sata",
      "hd desconecta",
      "cabo de hd",
      "hd não detectado",
      "hd nao detectado",
      "desconexões do hd ou ssd",
      "desconexoes do hd ou ssd",
      "erros de leitura intermitentes",
      "lentidão intermitente",
      "lentidao intermitente",
      "travamentos ao acessar o disco"
    ],
    "referencias_relacionais": {
      "correspondencia_tipo_peca": null,
      "ids_peca": [],
      "ids_orcamento": []
    },
    "integracao_projeto": {
      "componente_afetado": "cabo sata"
    },
    "rastreabilidade": {
      "data_criacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "data_atualizacao": {
        "$date": "2026-10-30T00:00:00Z"
      },
      "origem_informacoes": [
        "pesquisa_web",
        "conhecimento_tecnico_geral",
        "anexos_do_projeto"
      ],
      "classificacao_informacoes": {
        "identificacao": "inferencia_tecnica",
        "especificacoes_tecnicas": "inferencia_tecnica",
        "sintomas_e_falhas": "inferencia_tecnica",
        "diagnostico_e_manutencao": "inferencia_tecnica",
        "compatibilidade": "nao_verificada",
        "referencias_relacionais": "verificada_nos_anexos"
      },
      "fontes_referencia": [
        {
          "id": "F07",
          "titulo": "Western Digital Support: S.M.A.R.T. attributes for predicting HDD failure",
          "url": "https://support.wdc.com/knowledgebase/answer.aspx?ID=1087"
        },
        {
          "id": "ANX01",
          "titulo": "Anexo do projeto: Anotações_para_o_Banco_de_Dados_No-SQL.pdf",
          "url": null
        }
      ],
      "nivel_confianca": "media",
      "observacoes": "Conteúdo baseado em conhecimento técnico geral (inferência técnica); sem fonte específica."
    }
  }
];

documentos.forEach(function (doc) {
  ["data_criacao", "data_atualizacao"].forEach(function (campo) {
    const valor = doc.rastreabilidade[campo];

    if (valor && typeof valor === "object" && valor.$date) {
      doc.rastreabilidade[campo] = new Date(valor.$date);
    } else if (typeof valor === "string") {
      doc.rastreabilidade[campo] = new Date(valor);
    }
  });
});

const resultado = colecao.bulkWrite(
  documentos.map(function (doc) {
    return {
      updateOne: {
        filter: { peca_id: doc.peca_id },
        update: { $setOnInsert: doc },
        upsert: true
      }
    };
  }),
  { ordered: false }
);

print("Documentos processados: " + documentos.length);
print("Novos documentos inseridos: " + resultado.upsertedCount);
print("Total na coleção: " + colecao.countDocuments());
