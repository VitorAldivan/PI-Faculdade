// 05_populacao_extra.js
// Gera 125 OS extras para o dashboard (total ~130).
// Clona um documento real de ordens_servico como modelo, para respeitar o validador.
// Rode UMA vez. Para desfazer, use o numero ULTIMO_FIXO impresso no inicio:
//   db.ordens_servico.deleteMany({ id_pedido: { $gt: ULTIMO_FIXO } })

const banco = db.getSiblingDB("assistencia_tecnica");
const TOTAL_EXTRAS = 125;

if (banco.ordens_servico.countDocuments({}) !== 5) {
  throw new Error("Esperava 5 OS (rode o 03 antes e nao rode este script duas vezes). Nada foi inserido.");
}

const modelo = banco.ordens_servico.findOne({});
const aparelhos = banco.aparelhos.find({}).toArray();
if (aparelhos.length === 0) {
  throw new Error("Nao ha aparelhos cadastrados. Nada foi inserido.");
}

const maiorId = banco.ordens_servico
  .find({}, { id_pedido: 1 })
  .toArray()
  .reduce((m, o) => Math.max(m, o.id_pedido || 0), 0);

print("ULTIMO_FIXO (guarde este numero para desfazer): " + maiorId);

const falhas = [
  { d: "Notebook não liga após queda de energia", cat: "FONTE_BATERIA", comp: "fonte" },
  { d: "Bateria não carrega fora da tomada", cat: "FONTE_BATERIA", comp: "bateria" },
  { d: "Tela trincada após queda", cat: "TELA", comp: "tela" },
  { d: "Teclado com teclas travadas após respingo de café", cat: "TECLADO", comp: "teclado" },
  { d: "Esquenta muito e desliga sozinho", cat: "REFRIGERACAO", comp: "cooler" },
  { d: "Sistema lento, demora para abrir programas", cat: "SOFTWARE", comp: "ssd" },
  { d: "Sem imagem no monitor, mas o computador liga", cat: "VIDEO", comp: "placa de video" },
  { d: "Computador com virus, precisa formatar", cat: "SOFTWARE", comp: "sistema" }
];

const statusPossiveis = [
  "FINALIZADA", "FINALIZADA", "FINALIZADA", "FINALIZADA",
  "EM_EXECUCAO", "AGUARDANDO_APROVACAO", "ABERTA", "CANCELADA"
];

const DIA = 86400000;
const agora = Date.now();
const sorteio = (arr) => arr[Math.floor(Math.random() * arr.length)];

const docs = [];
for (let i = 1; i <= TOTAL_EXTRAS; i++) {
  const doc = { ...modelo };
  delete doc._id;

  const ap = sorteio(aparelhos);
  const falha = sorteio(falhas);
  const status = sorteio(statusPossiveis);
  const entrada = new Date(agora - Math.floor(Math.random() * 180) * DIA);
  const prazo = 1 + Math.floor(Math.random() * 5);

  doc.id_pedido = maiorId + i;
  doc.clienteId = ap.clienteId;
  doc.aparelhoId = ap._id;
  doc.usuarioId = modelo.usuarioId;
  doc.tipo_equipamento = ap.tipo.charAt(0).toUpperCase() + ap.tipo.slice(1);
  doc.modelo_equipamento = ap.modelo;
  doc.descricaoFalha = falha.d;
  doc.categoriaDefeito = falha.cat;
  doc.componenteAfetado = falha.comp;
  doc.status = status;
  doc.dataEntrada = entrada;

  if (status === "FINALIZADA") {
    doc.dataSaida = new Date(entrada.getTime() + prazo * DIA);
    doc.custoReal = Math.round((90 + Math.random() * 360) * 100) / 100;
    doc.prazoRealDias = prazo;
  } else {
    delete doc.dataSaida;
    delete doc.custoReal;
    delete doc.prazoRealDias;
  }

  if ("reincidente" in doc) doc.reincidente = false;
  if ("pecasUtilizadas" in doc) doc.pecasUtilizadas = [];
  if ("recomendacoes" in doc) doc.recomendacoes = [];

  docs.push(doc);
}

const res = banco.ordens_servico.insertMany(docs);
print("OS inseridas: " + Object.keys(res.insertedIds).length);

print("Distribuicao por status:");
printjson(
  banco.ordens_servico
    .aggregate([{ $group: { _id: "$status", total: { $sum: 1 } } }, { $sort: { total: -1 } }])
    .toArray()
);
print("Total de OS agora: " + banco.ordens_servico.countDocuments({}));
