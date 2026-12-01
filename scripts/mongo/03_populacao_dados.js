const banco = db.getSiblingDB("assistencia_tecnica");

banco.regras_classificacao.insertMany([
  { palavrasChave: ["bateria", "não carrega", "nao carrega", "viciada", "inchada", "desliga fora da tomada", "só liga na tomada"], categoriaDefeito: "Alimentação e Bateria", componente: "bateria", prioridade: 10, ativo: true },
  { palavrasChave: ["conector", "jack", "dc jack", "mau contato carregador", "plugue frouxo", "faísca", "faisca"], categoriaDefeito: "Conector e Entrada DC", componente: "conector de carga", prioridade: 9, ativo: true },
  { palavrasChave: ["fonte", "atx", "não liga", "nao liga", "sem sinal", "cheiro de queimado", "estalo"], categoriaDefeito: "Fonte de Alimentação", componente: "fonte", prioridade: 10, ativo: true },
  { palavrasChave: ["cooler", "ventoinha", "superaquecimento", "aquecendo", "esquentando", "desliga por calor", "barulho no cooler"], categoriaDefeito: "Arrefecimento Térmico", componente: "cooler", prioridade: 8, ativo: true },
  { palavrasChave: ["pasta térmica", "pasta termica", "temperatura alta", "thermal throttling"], categoriaDefeito: "Arrefecimento Térmico", componente: "pasta térmica", prioridade: 7, ativo: true },
  { palavrasChave: ["tela", "display", "lcd", "led", "trincada", "quebrada", "sem vídeo", "sem video", "linhas na tela", "tela preta"], categoriaDefeito: "Display e Vídeo", componente: "tela", prioridade: 9, ativo: true },
  { palavrasChave: ["cabo flat", "flat", "pisca ao mexer a tampa", "imagem falha"], categoriaDefeito: "Display e Vídeo", componente: "cabo flat", prioridade: 8, ativo: true },
  { palavrasChave: ["teclado", "tecla falhando", "tecla presa", "líquido no teclado", "digitando sozinho"], categoriaDefeito: "Periféricos e Entrada", componente: "teclado", prioridade: 8, ativo: true },
  { palavrasChave: ["touchpad", "cursor travado", "trackpad"], categoriaDefeito: "Periféricos e Entrada", componente: "touchpad", prioridade: 7, ativo: true },
  { palavrasChave: ["memória", "ram", "bips", "tela azul", "travamento", "dram"], categoriaDefeito: "Memória e Processamento", componente: "memória ram", prioridade: 9, ativo: true },
  { palavrasChave: ["ssd", "hd", "disco", "lentidão extrema", "smart", "não reconhece disco", "bad block"], categoriaDefeito: "Armazenamento", componente: "ssd", prioridade: 9, ativo: true },
  { palavrasChave: ["placa-mãe", "placa mae", "curto", "não dá vídeo", "bga", "chipset", "sem alimentação"], categoriaDefeito: "Placa-Mãe e Eletrônica", componente: "placa-mãe", prioridade: 10, ativo: true },
  { palavrasChave: ["bios", "corrompida", "loop de boot", "não salva hora", "bateria cmos"], categoriaDefeito: "Firmware e BIOS", componente: "bios", prioridade: 8, ativo: true },
  { palavrasChave: ["dobradiça", "dobradica", "carcaça quebrada", "tampa solta"], categoriaDefeito: "Estrutura Mecânica", componente: "dobradiça", prioridade: 7, ativo: true },
  { palavrasChave: ["formatação", "formatar", "sistema corrompido", "vírus", "lentidão de software"], categoriaDefeito: "Software e Sistema", componente: "sistema operacional", prioridade: 6, ativo: true }
]);

banco.regras_estimativa.insertMany([
  { componente: "bateria", marca: "Dell", custoMedio: 180.0, prazoMedioDias: 2, quantidadeOS: 45, ativo: true, atualizadaEm: new Date() },
  { componente: "bateria", marca: "Lenovo", custoMedio: 170.0, prazoMedioDias: 2, quantidadeOS: 38, ativo: true, atualizadaEm: new Date() },
  { componente: "bateria", marca: "Acer", custoMedio: 160.0, prazoMedioDias: 2, quantidadeOS: 32, ativo: true, atualizadaEm: new Date() },
  { componente: "bateria", marca: "HP", custoMedio: 175.0, prazoMedioDias: 2, quantidadeOS: 29, ativo: true, atualizadaEm: new Date() },
  { componente: "bateria", marca: "Samsung", custoMedio: 165.0, prazoMedioDias: 2, quantidadeOS: 20, ativo: true, atualizadaEm: new Date() },
  { componente: "bateria", marca: "Apple", custoMedio: 350.0, prazoMedioDias: 3, quantidadeOS: 15, ativo: true, atualizadaEm: new Date() },
  { componente: "conector de carga", marca: "Dell", custoMedio: 150.0, prazoMedioDias: 1, quantidadeOS: 25, ativo: true, atualizadaEm: new Date() },
  { componente: "conector de carga", marca: "Lenovo", custoMedio: 140.0, prazoMedioDias: 1, quantidadeOS: 22, ativo: true, atualizadaEm: new Date() },
  { componente: "conector de carga", marca: "Acer", custoMedio: 140.0, prazoMedioDias: 1, quantidadeOS: 19, ativo: true, atualizadaEm: new Date() },
  { componente: "conector de carga", marca: "HP", custoMedio: 150.0, prazoMedioDias: 1, quantidadeOS: 18, ativo: true, atualizadaEm: new Date() },
  { componente: "fonte", marca: "Genérica", custoMedio: 90.0, prazoMedioDias: 1, quantidadeOS: 40, ativo: true, atualizadaEm: new Date() },
  { componente: "cooler", marca: "Dell", custoMedio: 120.0, prazoMedioDias: 1, quantidadeOS: 30, ativo: true, atualizadaEm: new Date() },
  { componente: "cooler", marca: "Lenovo", custoMedio: 110.0, prazoMedioDias: 1, quantidadeOS: 27, ativo: true, atualizadaEm: new Date() },
  { componente: "tela", marca: "Dell", custoMedio: 220.0, prazoMedioDias: 2, quantidadeOS: 35, ativo: true, atualizadaEm: new Date() },
  { componente: "tela", marca: "Lenovo", custoMedio: 200.0, prazoMedioDias: 2, quantidadeOS: 28, ativo: true, atualizadaEm: new Date() },
  { componente: "tela", marca: "Acer", custoMedio: 190.0, prazoMedioDias: 2, quantidadeOS: 26, ativo: true, atualizadaEm: new Date() },
  { componente: "placa-mãe", marca: "Dell", custoMedio: 380.0, prazoMedioDias: 4, quantidadeOS: 50, ativo: true, atualizadaEm: new Date() },
  { componente: "placa-mãe", marca: "Lenovo", custoMedio: 350.0, prazoMedioDias: 4, quantidadeOS: 42, ativo: true, atualizadaEm: new Date() },
  { componente: "placa-mãe", marca: "Acer", custoMedio: 330.0, prazoMedioDias: 4, quantidadeOS: 38, ativo: true, atualizadaEm: new Date() },
  { componente: "ssd", marca: "Kingston", custoMedio: 100.0, prazoMedioDias: 1, quantidadeOS: 65, ativo: true, atualizadaEm: new Date() },
  { componente: "memória ram", marca: "Kingston", custoMedio: 80.0, prazoMedioDias: 1, quantidadeOS: 55, ativo: true, atualizadaEm: new Date() },
  { componente: "teclado", marca: "Dell", custoMedio: 130.0, prazoMedioDias: 2, quantidadeOS: 24, ativo: true, atualizadaEm: new Date() },
  { componente: "sistema operacional", marca: "Todas", custoMedio: 120.0, prazoMedioDias: 1, quantidadeOS: 80, ativo: true, atualizadaEm: new Date() }
]);

banco.regras_recomendacao.insertMany([
  { categoriaDefeito: "Alimentação e Bateria", componente: "bateria", texto: "Substituição do pack de bateria de lítio por modelo compatível e calibração de ciclos de carga.", mesesSugeridos: 24, servicoProdutoRelacionado: "Bateria Li-ion", ativo: true },
  { categoriaDefeito: "Conector e Entrada DC", componente: "conector de carga", texto: "Ressolda ou troca de módulo DC Jack com conector proprietário testado em bancada.", mesesSugeridos: 12, servicoProdutoRelacionado: "Jack DC", ativo: true },
  { categoriaDefeito: "Fonte de Alimentação", componente: "fonte", texto: "Substituição por fonte ATX com PFC ativo e certificação 80 Plus para estabilidade de tensão.", mesesSugeridos: 36, servicoProdutoRelacionado: "Fonte ATX", ativo: true },
  { categoriaDefeito: "Arrefecimento Térmico", componente: "cooler", texto: "Limpeza ultrassônica de dissipador, troca de ventoinha e aplicação de pasta térmica de prata.", mesesSugeridos: 12, servicoProdutoRelacionado: "Limpeza e Troca de Pasta Térmica", ativo: true },
  { categoriaDefeito: "Display e Vídeo", componente: "tela", texto: "Troca do display LCD/LED e teste de integridade do cabo flat na articulação da carcaça.", mesesSugeridos: 36, servicoProdutoRelacionado: "Tela LED/LCD", ativo: true },
  { categoriaDefeito: "Placa-Mãe e Eletrônica", componente: "placa-mãe", texto: "Reparo eletrônico em nível de circuito (SMD/BGA), substituição de MOSFETs e gravação de BIOS.", mesesSugeridos: 24, servicoProdutoRelacionado: "Reparo de Placa-Mãe", ativo: true },
  { categoriaDefeito: "Armazenamento", componente: "ssd", texto: "Instalação de SSD NVMe ou SATA com clonagem/backup de segurança dos dados do cliente.", mesesSugeridos: 48, servicoProdutoRelacionado: "SSD de Alta Performance", ativo: true },
  { categoriaDefeito: "Periféricos e Entrada", componente: "teclado", texto: "Substituição do teclado e limpeza dos contatos internos da carcaça.", mesesSugeridos: 24, servicoProdutoRelacionado: "Teclado de Reposição", ativo: true },
  { categoriaDefeito: "Software e Sistema", componente: "sistema operacional", texto: "Formatação limpa com instalação de drivers oficiais e otimização de inicialização.", mesesSugeridos: 12, servicoProdutoRelacionado: "Formatação e Otimização", ativo: true }
]);

banco.usuarios.insertMany([
  { nome: "Carlos Gestor", login: "gestor", senhaHash: "8c6976e5b5410415bde908bd4dee15dfb167a9c873fc4bb8a81f6f2ab448a918", perfil: "gestor", ativo: true },
  { nome: "Marcos Técnico", login: "tecnico", senhaHash: "8c6976e5b5410415bde908bd4dee15dfb167a9c873fc4bb8a81f6f2ab448a918", perfil: "tecnico", ativo: true }
]);

const c1 = banco.clientes.insertOne({
  id_cliente: 1,
  nome: "Ana Clara Mendes",
  cpf_cnpj: "123.456.789-00",
  contato: { telefone: "(11) 98765-4321", email: "ana.mendes@email.com" },
  endereco: { logradouro: "Av. Paulista, 1500", bairro: "Bela Vista", cidade: "São Paulo", cep: "01310-100" },
  dataCadastro: new Date("2026-01-10T10:00:00Z"),
  ativo: true
});

const c2 = banco.clientes.insertOne({
  id_cliente: 2,
  nome: "Tech Solucoes Ltda",
  cpf_cnpj: "12.345.678/0001-90",
  contato: { telefone: "(11) 3456-7890", email: "contato@techsolucoes.com.br" },
  endereco: { logradouro: "Rua Funchal, 418", bairro: "Vila Olímpia", cidade: "São Paulo", cep: "04551-060" },
  dataCadastro: new Date("2026-01-15T14:30:00Z"),
  ativo: true
});

const c3 = banco.clientes.insertOne({
  id_cliente: 3,
  nome: "Bruno Henrique Santos",
  cpf_cnpj: "234.567.890-11",
  contato: { telefone: "(11) 97654-3210", email: "bruno.santos@email.com" },
  endereco: { logradouro: "Rua Vergueiro, 3000", bairro: "Vila Mariana", cidade: "São Paulo", cep: "04102-000" },
  dataCadastro: new Date("2026-02-01T09:15:00Z"),
  ativo: true
});

const c4 = banco.clientes.insertOne({
  id_cliente: 4,
  nome: "Mariana Silva Oliveira",
  cpf_cnpj: "345.678.901-22",
  contato: { telefone: "(11) 96543-2109", email: "mariana.silva@email.com" },
  endereco: { logradouro: "Rua Domingos de Morais, 1200", bairro: "Vila Mariana", cidade: "São Paulo", cep: "04010-100" },
  dataCadastro: new Date("2026-02-10T11:00:00Z"),
  ativo: true
});

const c5 = banco.clientes.insertOne({
  id_cliente: 5,
  nome: "Padaria e Cafe Central",
  cpf_cnpj: "23.456.789/0001-01",
  contato: { telefone: "(11) 2345-6789", email: "financeiro@cafecentral.com.br" },
  endereco: { logradouro: "Rua do Ipiranga, 450", bairro: "Ipiranga", cidade: "São Paulo", cep: "04201-000" },
  dataCadastro: new Date("2026-02-20T16:45:00Z"),
  ativo: true
});

const ap1 = banco.aparelhos.insertOne({
  id_aparelho: 1,
  clienteId: c1.insertedId,
  tipo: "notebook",
  marca: "Dell",
  modelo: "Inspiron 15 5510",
  numeroSerie: "BR-DL-5510-9871",
  dataCadastro: new Date("2026-01-10T10:05:00Z")
});

const ap2 = banco.aparelhos.insertOne({
  id_aparelho: 2,
  clienteId: c2.insertedId,
  tipo: "desktop",
  marca: "Lenovo",
  modelo: "ThinkCentre M70q",
  numeroSerie: "BR-LN-M70Q-1122",
  dataCadastro: new Date("2026-01-15T14:35:00Z")
});

const ap3 = banco.aparelhos.insertOne({
  id_aparelho: 3,
  clienteId: c3.insertedId,
  tipo: "notebook",
  marca: "Acer",
  modelo: "Nitro 5 AN515",
  numeroSerie: "BR-AC-N515-4433",
  dataCadastro: new Date("2026-02-01T09:20:00Z")
});

const ap4 = banco.aparelhos.insertOne({
  id_aparelho: 4,
  clienteId: c4.insertedId,
  tipo: "notebook",
  marca: "Lenovo",
  modelo: "IdeaPad 3",
  numeroSerie: "BR-LN-IP3-5566",
  dataCadastro: new Date("2026-02-10T11:05:00Z")
});

const ap5 = banco.aparelhos.insertOne({
  id_aparelho: 5,
  clienteId: c5.insertedId,
  tipo: "desktop",
  marca: "Genérica",
  modelo: "PC Caixa PDV Core i3",
  numeroSerie: "PDV-CX-01-2024",
  dataCadastro: new Date("2026-02-20T16:50:00Z")
});

const uTecnico = banco.usuarios.findOne({ login: "tecnico" });

banco.ordens_servico.insertMany([
  {
    id_pedido: 1,
    clienteId: c1.insertedId,
    aparelhoId: ap1.insertedId,
    usuarioId: uTecnico._id,
    cliente_nome: "Ana Clara Mendes",
    tipo_equipamento: "Notebook",
    modelo_equipamento: "Dell Inspiron 15 5510",
    marca: "Dell",
    descricaoFalha: "Bateria não carrega fora da tomada e esquenta perto da dobradiça",
    categoriaDefeito: "Alimentação e Bateria",
    componenteAfetado: "bateria",
    status: "Finalizado",
    dataEntrada: new Date("2026-02-15T09:00:00Z"),
    dataSaida: new Date("2026-02-17T17:00:00Z"),
    custoReal: 380.0,
    prazoRealDias: 2,
    reincidente: false,
    recomendacoes: [
      {
        tipo_reparo: "Substituição de bateria interna Li-ion",
        solucao: "Troca da bateria interna e calibração de ciclos",
        pecas_sugeridas: ["PEC-0001"],
        estimativa_mao_de_obra: 180.0,
        prazo_dias: 2
      }
    ],
    pecasUtilizadas: [{ peca_id: "PEC-0001", nome: "Bateria interna de notebook", quantidade: 1, valor: 200.0 }],
    data_abertura: new Date("2026-02-15T09:00:00Z")
  },
  {
    id_pedido: 2,
    clienteId: c2.insertedId,
    aparelhoId: ap2.insertedId,
    usuarioId: uTecnico._id,
    cliente_nome: "Tech Solucoes Ltda",
    tipo_equipamento: "Desktop",
    modelo_equipamento: "Lenovo ThinkCentre M70q",
    marca: "Lenovo",
    descricaoFalha: "Lentidão extrema e travamento ao abrir o Windows",
    categoriaDefeito: "Armazenamento",
    componenteAfetado: "ssd",
    status: "Finalizado",
    dataEntrada: new Date("2026-02-20T10:30:00Z"),
    dataSaida: new Date("2026-02-21T16:00:00Z"),
    custoReal: 420.0,
    prazoRealDias: 1,
    reincidente: false,
    recomendacoes: [
      {
        tipo_reparo: "Upgrade para SSD NVMe e Clonagem",
        solucao: "Substituição de HD antigo por SSD NVMe 500GB",
        pecas_sugeridas: ["PEC-0044"],
        estimativa_mao_de_obra: 120.0,
        prazo_dias: 1
      }
    ],
    pecasUtilizadas: [{ peca_id: "PEC-0044", nome: "SSD SATA 500GB", quantidade: 1, valor: 300.0 }],
    data_abertura: new Date("2026-02-20T10:30:00Z")
  },
  {
    id_pedido: 3,
    clienteId: c3.insertedId,
    aparelhoId: ap3.insertedId,
    usuarioId: uTecnico._id,
    cliente_nome: "Bruno Henrique Santos",
    tipo_equipamento: "Notebook",
    modelo_equipamento: "Acer Nitro 5 AN515",
    marca: "Acer",
    descricaoFalha: "Cooler fazendo muito barulho e desligando em jogos por superaquecimento",
    categoriaDefeito: "Arrefecimento Térmico",
    componenteAfetado: "cooler",
    status: "Em Andamento",
    dataEntrada: new Date("2026-03-01T14:00:00Z"),
    dataSaida: null,
    custoReal: 260.0,
    prazoRealDias: 2,
    reincidente: false,
    recomendacoes: [
      {
        tipo_reparo: "Limpeza técnica, troca de ventoinha e pasta térmica de prata",
        solucao: "Desmontagem e desobstrução de aletas com aplicação de pasta térmica",
        pecas_sugeridas: ["PEC-0036"],
        estimativa_mao_de_obra: 160.0,
        prazo_dias: 2
      }
    ],
    pecasUtilizadas: [],
    data_abertura: new Date("2026-03-01T14:00:00Z")
  },
  {
    id_pedido: 4,
    clienteId: c4.insertedId,
    aparelhoId: ap4.insertedId,
    usuarioId: uTecnico._id,
    cliente_nome: "Mariana Silva Oliveira",
    tipo_equipamento: "Notebook",
    modelo_equipamento: "Lenovo IdeaPad 3",
    marca: "Lenovo",
    descricaoFalha: "Caiu no chão, tela trincou e não exibe imagem",
    categoriaDefeito: "Display e Vídeo",
    componenteAfetado: "tela",
    status: "Pendente",
    dataEntrada: new Date("2026-03-05T08:45:00Z"),
    dataSaida: null,
    custoReal: 550.0,
    prazoRealDias: 3,
    reincidente: false,
    recomendacoes: [
      {
        tipo_reparo: "Troca de display LED 15.6 polegadas",
        solucao: "Substituição do painel quebrado e teste de dobradiça",
        pecas_sugeridas: ["PEC-0021"],
        estimativa_mao_de_obra: 200.0,
        prazo_dias: 3
      }
    ],
    pecasUtilizadas: [],
    data_abertura: new Date("2026-03-05T08:45:00Z")
  },
  {
    id_pedido: 5,
    clienteId: c5.insertedId,
    aparelhoId: ap5.insertedId,
    usuarioId: uTecnico._id,
    cliente_nome: "Padaria e Cafe Central",
    tipo_equipamento: "Desktop",
    modelo_equipamento: "PC Caixa PDV Core i3",
    marca: "Genérica",
    descricaoFalha: "Computador não liga após queda de energia do bairro",
    categoriaDefeito: "Fonte de Alimentação",
    componenteAfetado: "fonte",
    status: "Pendente",
    dataEntrada: new Date("2026-03-06T11:20:00Z"),
    dataSaida: null,
    custoReal: 280.0,
    prazoRealDias: 1,
    reincidente: false,
    recomendacoes: [
      {
        tipo_reparo: "Substituição de fonte ATX 500W",
        solucao: "Troca da fonte queimada e teste de tensões de trilho 12V/5V",
        pecas_sugeridas: ["PEC-0003"],
        estimativa_mao_de_obra: 90.0,
        prazo_dias: 1
      }
    ],
    pecasUtilizadas: [],
    data_abertura: new Date("2026-03-06T11:20:00Z")
  }
]);

banco.servicos.insertMany([
  {
    id_servico: 1,
    id_pedido: 1,
    modelo_equipamento: "Dell Inspiron 15 5510",
    tecnico_responsavel: "Marcos Técnico",
    tipo_reparo: "Troca de Bateria Li-ion",
    valor_mao_de_obra: 180.0,
    status_servico: "Finalizado",
    data_inicio: new Date("2026-02-15T11:00:00Z"),
    data_fim: new Date("2026-02-17T16:30:00Z")
  },
  {
    id_servico: 2,
    id_pedido: 2,
    modelo_equipamento: "Lenovo ThinkCentre M70q",
    tecnico_responsavel: "Marcos Técnico",
    tipo_reparo: "Upgrade SSD e Clonagem",
    valor_mao_de_obra: 120.0,
    status_servico: "Finalizado",
    data_inicio: new Date("2026-02-20T11:00:00Z"),
    data_fim: new Date("2026-02-21T15:00:00Z")
  },
  {
    id_servico: 3,
    id_pedido: 3,
    modelo_equipamento: "Acer Nitro 5 AN515",
    tecnico_responsavel: "Marcos Técnico",
    tipo_reparo: "Limpeza Térmica e Ventoinha",
    valor_mao_de_obra: 160.0,
    status_servico: "Em Andamento",
    data_inicio: new Date("2026-03-01T15:00:00Z"),
    data_fim: null
  },
  {
    id_servico: 4,
    id_pedido: 4,
    modelo_equipamento: "Lenovo IdeaPad 3",
    tecnico_responsavel: "Marcos Técnico",
    tipo_reparo: "Substituição de Tela LED",
    valor_mao_de_obra: 200.0,
    status_servico: "Pendente",
    data_inicio: new Date("2026-03-05T09:00:00Z"),
    data_fim: null
  },
  {
    id_servico: 5,
    id_pedido: 5,
    modelo_equipamento: "PC Caixa PDV Core i3",
    tecnico_responsavel: "Marcos Técnico",
    tipo_reparo: "Troca de Fonte ATX",
    valor_mao_de_obra: 90.0,
    status_servico: "Pendente",
    data_inicio: new Date("2026-03-06T12:00:00Z"),
    data_fim: null
  }
]);

banco.pecas.insertMany([
  {
    id_peca: 1,
    catalogoPecaId: "PEC-0001",
    nome: "Bateria Dell Inspiron 5510 54Wh",
    codigo_referencia: "BAT-DL-5510",
    fornecedor: "Distribuidora Baterias BR",
    quantidadeEstoque: 8,
    estoqueMinimo: 3,
    precoCusto: 160.0,
    preco_venda: 240.0,
    ativo: true
  },
  {
    id_peca: 2,
    catalogoPecaId: "PEC-0002",
    nome: "Carregador Dell 65W 19.5V 4.5mm",
    codigo_referencia: "CAR-DL-65W",
    fornecedor: "Distribuidora Baterias BR",
    quantidadeEstoque: 15,
    estoqueMinimo: 5,
    precoCusto: 65.0,
    preco_venda: 120.0,
    ativo: true
  },
  {
    id_peca: 3,
    catalogoPecaId: "PEC-0003",
    nome: "Fonte ATX 500W 80 Plus Bronze",
    codigo_referencia: "PSU-500W-BR",
    fornecedor: "Ching Chang Chong Equipamentos Ltda",
    quantidadeEstoque: 12,
    estoqueMinimo: 4,
    precoCusto: 140.0,
    preco_venda: 230.0,
    ativo: true
  },
  {
    id_peca: 4,
    catalogoPecaId: "PEC-0004",
    nome: "Conector DC Jack com Chicote Dell",
    codigo_referencia: "DCJ-DL-5500",
    fornecedor: "Ching Chang Chong Equipamentos Ltda",
    quantidadeEstoque: 20,
    estoqueMinimo: 5,
    precoCusto: 18.0,
    preco_venda: 50.0,
    ativo: true
  },
  {
    id_peca: 5,
    catalogoPecaId: "PEC-0044",
    nome: "SSD Kingston 480GB SATA III",
    codigo_referencia: "SSD-KNG-480",
    fornecedor: "Ingram Micro Brasil",
    quantidadeEstoque: 25,
    estoqueMinimo: 6,
    precoCusto: 150.0,
    preco_venda: 240.0,
    ativo: true
  },
  {
    id_peca: 6,
    catalogoPecaId: "PEC-0016",
    nome: "Memória DDR4 8GB 3200MHz Kingston Fury",
    codigo_referencia: "RAM-DDR4-8G",
    fornecedor: "Ingram Micro Brasil",
    quantidadeEstoque: 18,
    estoqueMinimo: 5,
    precoCusto: 110.0,
    preco_venda: 180.0,
    ativo: true
  }
]);

banco.pagamentos.insertMany([
  {
    id_pagamento: 1,
    id_pedido: 1,
    cliente: "Ana Clara Mendes",
    valor_pago: 380.0,
    forma_pagamento: "PIX",
    data_pagamento: new Date("2026-02-17T17:05:00Z"),
    status_pagamento: "Confirmado"
  },
  {
    id_pagamento: 2,
    id_pedido: 2,
    cliente: "Tech Solucoes Ltda",
    valor_pago: 420.0,
    forma_pagamento: "Cartão de Crédito",
    data_pagamento: new Date("2026-02-21T16:15:00Z"),
    status_pagamento: "Confirmado"
  }
]);

banco.empresa.insertMany([
  {
    razão_social: "Microsoft do Brasil Ltda",
    cnpj: 123456,
    fones: [1150607000, 1150608000],
    endereço: "Av. Engenheiro Berrini, 1000 - Brooklin - São Paulo",
    tipo_empresa: "Fabricante",
    ano_fundação: 1975
  },
  {
    razão_social: "IBM do Brasil Ltda",
    cnpj: 789012,
    endereço: {
      logradouro: "Rua Tutóia",
      número: 1157,
      bairro: "Vila Mariana",
      município: "São Paulo",
      UF: "SP",
      CEP: "04007-900"
    },
    fones: [
      { ddd: 11, número: 50312000 },
      { ddd: 11, número: 50313000 }
    ],
    tipo_empresa: "Fabricante",
    ano_fundação: 1911
  },
  {
    razão_social: "Ching Chang Chong Equipamentos Ltda",
    cnpj: 33224455,
    endereço: "Via Anchieta, 12000 - São Bernardo do Campo - SP",
    fones: [1156744000, 1156755000],
    tipo_empresa: "Fornecedor",
    ano_fundação: 2010
  },
  {
    razão_social: "Lenovo Tecnologia Brasil Ltda",
    cnpj: 44556677,
    endereço: "Rodovia Senador José Ermírio de Moraes, km 11 - Sorocaba - SP",
    fones: [1530301000],
    tipo_empresa: "Fabricante",
    ano_fundação: 1984
  }
]);

banco.software.insertMany([
  { id: "WIN11", nome: "Windows 11 Pro", versão: "23H2", tipo_softw: "Sistema Operacional", fabricante_cnpj: 123456 },
  { id: "OFF365", nome: "Microsoft 365 Business", versão: "2402", tipo_softw: "Automação Escritório", fabricante_cnpj: 123456 },
  { id: "DB2", nome: "IBM DB2 Enterprise", versão: "12.1.0", tipo_softw: "SGBD", fabricante_cnpj: 789012 }
]);

banco.departamento.insertMany([
  { id: 10, nome: "Informática e Manutenção", centro_custo: "10.2.3", localização: "Bancada Técnica 1" },
  { id: 20, nome: "Administração e Vendas", centro_custo: "20.1.1", localização: "Balcão de Atendimento" }
]);

banco.equipamento.insertMany([
  {
    num_patrimonio: 100,
    tipo_eqpto: "Computador",
    marca: "Lenovo",
    modelo: "ThinkCentre M70q",
    num_serie: "LN-M70Q-9988",
    características: { processador: "Intel Core i5", ram: "16GB", disco: "SSD 512GB" },
    fornecedor_cnpj: 33224455,
    deptos_alocação: [
      { depto: 10, dt_alocação: new Date("2025-01-10T01:30:00Z"), dt_retirada: new Date("2026-03-11T03:30:00Z") },
      { depto: 20, dt_alocação: new Date("2026-03-12T12:30:00Z"), dt_retirada: null }
    ],
    softwares_instalados: [
      { softw: "WIN11", dt_instalação: new Date("2026-02-20T00:00:00Z"), licenca: "WXY-1234" },
      { softw: "OFF365", dt_instalação: new Date("2026-02-20T00:00:00Z"), licenca: "OF-9876" }
    ],
    perifericos_instalados: [
      { patrimonio_periférico: 201, tipo_perif: "Monitor", marca: "Lenovo", modelo: "ThinkVision 24", data_instalacao: new Date("2026-02-20T00:00:00Z") }
    ]
  },
  {
    num_patrimonio: 101,
    tipo_eqpto: "Computador",
    marca: "Dell",
    modelo: "OptiPlex 7090",
    num_serie: "DL-OPT-5544",
    características: { processador: "Intel Core i7", ram: "32GB", disco: "SSD 1TB" },
    fornecedor_cnpj: 33224455,
    deptos_alocação: [
      { depto: 10, dt_alocação: new Date("2026-01-15T08:00:00Z"), dt_retirada: null }
    ],
    softwares_instalados: [
      { softw: "WIN11", dt_instalação: new Date("2026-01-15T00:00:00Z"), licenca: "DL-WIN-11" }
    ]
  }
]);
