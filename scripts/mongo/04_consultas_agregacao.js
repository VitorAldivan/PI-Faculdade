const banco = db.getSiblingDB("assistencia_tecnica");

banco.software.aggregate([
  { $match: { "fabricante_cnpj": { $exists: true } } },
  { $lookup: {
      from: "empresa",
      localField: "fabricante_cnpj",
      foreignField: "cnpj",
      as: "fabricante"
  } },
  { $unwind: "$fabricante" },
  { $project: {
      _id: 0,
      nome: 1,
      versão: 1,
      "fabricante.razão_social": 1,
      "fabricante.fones": 1
  } }
]);

banco.equipamento.aggregate([
  { $match: { tipo_eqpto: /computador/i } },
  { $match: { "softwares_instalados": { $exists: true } } },
  { $unwind: "$softwares_instalados" },
  { $lookup: {
      from: "software",
      localField: "softwares_instalados.softw",
      foreignField: "id",
      as: "softw_instalação"
  } },
  { $unwind: "$softw_instalação" },
  { $project: {
      _id: 0,
      num_patrimonio: 1,
      marca: 1,
      "características.processador": 1,
      "softw_instalação.nome": 1,
      "softw_instalação.versão": 1,
      "softwares_instalados.dt_instalação": 1
  } }
]);

banco.departamento.aggregate([
  { $lookup: {
      from: "equipamento",
      localField: "id",
      foreignField: "deptos_alocação.depto",
      as: "Eqptos_alocados"
  } },
  { $unwind: "$Eqptos_alocados" },
  { $unwind: "$Eqptos_alocados.deptos_alocação" },
  { $match: { "Eqptos_alocados.deptos_alocação.dt_retirada": null } },
  { $project: {
      nome: 1,
      centro_custo: 1,
      "Eqptos_alocados.num_patrimonio": 1,
      "Eqptos_alocados.características.processador": 1,
      "Eqptos_alocados.deptos_alocação.dt_alocação": 1,
      _id: 0
  } }
]);

banco.equipamento.aggregate([
  { $match: { tipo_eqpto: /computador/i } },
  { $lookup: {
      from: "equipamento",
      localField: "perifericos_instalados.patrimonio_periférico",
      foreignField: "num_patrimonio",
      as: "Perifericos_instalação"
  } },
  { $unwind: "$Perifericos_instalação" },
  { $match: {
      $and: [
        { "Perifericos_instalação.marca": { $not: /LG/i } },
        { "Perifericos_instalação.marca": { $not: /hp/i } }
      ]
  } },
  { $project: {
      num_patrimonio: 1,
      marca: 1,
      "características.processador": 1,
      "Perifericos_instalação.patrimonio_periférico": 1,
      "Perifericos_instalação.marca": 1,
      "Perifericos_instalação.tipo_perif": 1,
      _id: 0
  } }
]);

banco.ordens_servico.aggregate([
  { $lookup: {
      from: "clientes",
      localField: "clienteId",
      foreignField: "_id",
      as: "dados_cliente"
  } },
  { $unwind: "$dados_cliente" },
  { $project: {
      id_pedido: 1,
      cliente: "$dados_cliente.nome",
      telefone: "$dados_cliente.contato.telefone",
      tipo_equipamento: 1,
      modelo_equipamento: 1,
      descricaoFalha: 1,
      categoriaDefeito: 1,
      status: 1,
      dataEntrada: 1
  } },
  { $sort: { id_pedido: -1 } }
]);

banco.pagamentos.aggregate([
  { $match: { status_pagamento: "Confirmado" } },
  { $group: {
      _id: null,
      total_faturamento: { $sum: "$valor_pago" },
      ticket_medio: { $avg: "$valor_pago" }
  } }
]);

banco.ordens_servico.aggregate([
  { $group: {
      _id: "$categoriaDefeito",
      total_casos: { $sum: 1 },
      custo_medio: { $avg: "$custoReal" }
  } },
  { $sort: { total_casos: -1 } }
]);
