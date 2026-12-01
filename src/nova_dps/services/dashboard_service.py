from datetime import datetime
from src.nova_dps.infra.database import get_database

class DashboardService:
    @staticmethod
    def obter_kpis():
        db = get_database()
        total_pedidos = db.ordens_servico.count_documents({})
        pedidos_abertos = db.ordens_servico.count_documents({
            "status": {"$in": ["Pendente", "Em Andamento", "Aberto", "Em Análise", "Em Manutenção"]}
        })
        
        agg_pag = list(db.pagamentos.aggregate([
            {"$match": {"status_pagamento": "Confirmado"}},
            {"$group": {
                "_id": None,
                "total": {"$sum": "$valor_pago"},
                "medio": {"$avg": "$valor_pago"}
            }}
        ]))
        
        faturamento_total = float(agg_pag[0]["total"]) if agg_pag else 0.0
        ticket_medio = float(agg_pag[0]["medio"]) if agg_pag else 0.0
        total_clientes = db.clientes.count_documents({"ativo": True})

        return {
            "total_pedidos": total_pedidos,
            "pedidos_abertos": pedidos_abertos,
            "faturamento_total": faturamento_total,
            "ticket_medio": ticket_medio,
            "total_clientes": total_clientes
        }

    @staticmethod
    def fila_servicos_pendentes():
        db = get_database()
        ordens = list(db.ordens_servico.find({
            "status": {"$nin": ["Finalizado", "Entregue", "Cancelado"]}
        }).sort("data_abertura", 1).limit(50))

        resultado = []
        for o in ordens:
            c = db.clientes.find_one({"id_cliente": o.get("id_cliente")})
            tel = c.get("contato", {}).get("telefone", "") if c else ""
            
            recs = o.get("recomendacoes", [])
            reparo = recs[0].get("tipo_reparo", "") if recs else ""
            if not reparo:
                s = db.servicos.find_one({"id_pedido": o.get("id_pedido")})
                reparo = s.get("tipo_reparo", "") if s else ""

            resultado.append({
                "id_pedido": o.get("id_pedido", 0),
                "cliente": o.get("cliente_nome", "Cliente"),
                "telefone": tel,
                "modelo_equipamento": o.get("modelo_equipamento", ""),
                "tipo_reparo": reparo,
                "status_servico": o.get("status", "Pendente"),
                "data_abertura": o.get("data_abertura", o.get("dataEntrada", datetime.now()))
            })
        return resultado

    @staticmethod
    def faturamento_por_mes():
        db = get_database()
        pags = list(db.pagamentos.find({"status_pagamento": "Confirmado"}))
        meses = {}
        for p in pags:
            dt = p.get("data_pagamento")
            if isinstance(dt, datetime):
                chave = dt.strftime("%Y-%m")
            else:
                chave = str(dt)[:7]
            meses[chave] = meses.get(chave, 0.0) + float(p.get("valor_pago", 0.0))
        
        ordenados = sorted(meses.items(), key=lambda x: x[0])
        return ordenados[-6:]

    @staticmethod
    def distribuicao_tipos_reparo():
        db = get_database()
        agg = list(db.servicos.aggregate([
            {"$group": {"_id": "$tipo_reparo", "qtd": {"$sum": 1}}},
            {"$sort": {"qtd": -1}},
            {"$limit": 5}
        ]))
        return [(item["_id"], item["qtd"]) for item in agg if item["_id"]]
