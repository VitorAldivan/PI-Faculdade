from datetime import datetime
from src.nova_dps.infra.database import get_database
from src.nova_dps.services.recomendacao_service import RecomendacaoService

class CrudService:
    @staticmethod
    def listar_clientes():
        db = get_database()
        clientes = list(db.clientes.find({"ativo": True}).sort("id_cliente", -1))
        resultado = []
        for c in clientes:
            contato = c.get("contato") or {}
            endereco = c.get("endereco") or {}
            resultado.append({
                "id_cliente": c.get("id_cliente", 0),
                "nome": c.get("nome", ""),
                "cpf_cnpj": c.get("cpf_cnpj", ""),
                "telefone": contato.get("telefone", ""),
                "email": contato.get("email", ""),
                "endereco": endereco.get("logradouro", ""),
                "bairro": endereco.get("bairro", ""),
                "cidade": endereco.get("cidade", "São Paulo")
            })
        return resultado

    @staticmethod
    def salvar_cliente(nome, cpf_cnpj, telefone, email, endereco, bairro, cidade="São Paulo"):
        db = get_database()
        ultimo = db.clientes.find_one(sort=[("id_cliente", -1)])
        proximo_id = (ultimo.get("id_cliente", 0) + 1) if ultimo else 1
        
        doc = {
            "id_cliente": proximo_id,
            "nome": nome.strip(),
            "cpf_cnpj": cpf_cnpj.strip(),
            "contato": {
                "telefone": telefone.strip(),
                "email": email.strip()
            },
            "endereco": {
                "logradouro": endereco.strip(),
                "bairro": bairro.strip(),
                "cidade": cidade.strip()
            },
            "dataCadastro": datetime.now(),
            "ativo": True
        }
        db.clientes.insert_one(doc)
        return proximo_id

    @staticmethod
    def atualizar_cliente(id_cliente, nome, cpf_cnpj, telefone, email, endereco, bairro, cidade):
        db = get_database()
        db.clientes.update_one(
            {"id_cliente": int(id_cliente)},
            {"$set": {
                "nome": nome.strip(),
                "cpf_cnpj": cpf_cnpj.strip(),
                "contato.telefone": telefone.strip(),
                "contato.email": email.strip(),
                "endereco.logradouro": endereco.strip(),
                "endereco.bairro": bairro.strip(),
                "endereco.cidade": cidade.strip()
            }}
        )

    @staticmethod
    def inativar_cliente(id_cliente):
        db = get_database()
        db.clientes.update_one({"id_cliente": int(id_cliente)}, {"$set": {"ativo": False}})

    @staticmethod
    def atualizar_status_pedido(id_pedido, novo_status):
        db = get_database()
        db.ordens_servico.update_one(
            {"id_pedido": int(id_pedido)},
            {"$set": {"status": novo_status}}
        )
        db.servicos.update_one(
            {"id_pedido": int(id_pedido)},
            {"$set": {"status_servico": novo_status}}
        )

    @staticmethod
    def atualizar_status_servico(id_servico, novo_status):
        db = get_database()
        serv = db.servicos.find_one({"id_servico": int(id_servico)})
        db.servicos.update_one(
            {"id_servico": int(id_servico)},
            {"$set": {"status_servico": novo_status}}
        )
        if serv and "id_pedido" in serv:
            db.ordens_servico.update_one(
                {"id_pedido": serv["id_pedido"]},
                {"$set": {"status": novo_status}}
            )

    @staticmethod
    def listar_pedidos():
        db = get_database()
        pedidos = list(db.ordens_servico.find().sort("id_pedido", -1))
        resultado = []
        for p in pedidos:
            cliente_nome = p.get("cliente_nome")
            if not cliente_nome and "id_cliente" in p:
                c = db.clientes.find_one({"id_cliente": p["id_cliente"]})
                cliente_nome = c.get("nome", "Cliente") if c else "Cliente"
            
            recs = p.get("recomendacoes", [])
            reparo_sugerido = recs[0].get("tipo_reparo", "") if recs else ""
            
            resultado.append({
                "id_pedido": p.get("id_pedido", 0),
                "cliente": cliente_nome,
                "tipo_equipamento": p.get("tipo_equipamento", "Notebook"),
                "modelo_equipamento": p.get("modelo_equipamento", ""),
                "status_pedido": p.get("status", "Pendente"),
                "descricao_falha": p.get("descricaoFalha", ""),
                "categoria_defeito": p.get("categoriaDefeito", ""),
                "componente_afetado": p.get("componenteAfetado", ""),
                "tipo_reparo": reparo_sugerido,
                "data_abertura": p.get("data_abertura", p.get("dataEntrada", datetime.now()))
            })
        return resultado

    @staticmethod
    def salvar_pedido(id_cliente, tipo_eq, modelo, falha, status_p, recomendacao=None):
        db = get_database()
        if not recomendacao:
            recomendacao = RecomendacaoService.obter_recomendacao(tipo_eq, modelo, falha)

        ultimo_p = db.ordens_servico.find_one(sort=[("id_pedido", -1)])
        proximo_id_p = (ultimo_p.get("id_pedido", 0) + 1) if ultimo_p else 1

        cliente = db.clientes.find_one({"id_cliente": int(id_cliente)})
        cliente_nome = cliente.get("nome", "Cliente") if cliente else "Cliente"

        doc_os = {
            "id_pedido": proximo_id_p,
            "id_cliente": int(id_cliente),
            "cliente_nome": cliente_nome,
            "tipo_equipamento": tipo_eq,
            "modelo_equipamento": modelo,
            "descricaoFalha": falha,
            "categoriaDefeito": recomendacao.get("categoria_defeito", "Geral"),
            "componenteAfetado": recomendacao.get("componente_afetado", "geral"),
            "status": status_p,
            "dataEntrada": datetime.now(),
            "dataSaida": None,
            "custoReal": recomendacao.get("valor_estimado_mao_de_obra", 150.0),
            "prazoRealDias": recomendacao.get("prazo_estimado_dias", 2),
            "reincidente": False,
            "recomendacoes": [recomendacao],
            "pecasUtilizadas": recomendacao.get("pecas_recomendadas", []),
            "data_abertura": datetime.now()
        }
        db.ordens_servico.insert_one(doc_os)

        ultimo_s = db.servicos.find_one(sort=[("id_servico", -1)])
        proximo_id_s = (ultimo_s.get("id_servico", 0) + 1) if ultimo_s else 1

        doc_s = {
            "id_servico": proximo_id_s,
            "id_pedido": proximo_id_p,
            "modelo_equipamento": modelo,
            "tecnico_responsavel": "Marcos Técnico",
            "tipo_reparo": recomendacao.get("tipo_reparo", "Manutenção Preventiva"),
            "valor_mao_de_obra": recomendacao.get("valor_estimado_mao_de_obra", 150.0),
            "status_servico": status_p,
            "data_inicio": datetime.now(),
            "data_fim": None
        }
        db.servicos.insert_one(doc_s)
        return proximo_id_p

    @staticmethod
    def listar_servicos():
        db = get_database()
        servicos = list(db.servicos.find().sort("id_servico", -1))
        resultado = []
        for s in servicos:
            resultado.append({
                "id_servico": s.get("id_servico", 0),
                "id_pedido": s.get("id_pedido", 0),
                "modelo_equipamento": s.get("modelo_equipamento", ""),
                "tecnico_responsavel": s.get("tecnico_responsavel", "Marcos Técnico"),
                "tipo_reparo": s.get("tipo_reparo", ""),
                "valor_mao_de_obra": float(s.get("valor_mao_de_obra", 0.0)),
                "status_servico": s.get("status_servico", "Pendente")
            })
        return resultado

    @staticmethod
    def listar_pecas():
        db = get_database()
        pecas = list(db.pecas.find().sort("id_peca", -1))
        resultado = []
        for p in pecas:
            resultado.append({
                "id_peca": p.get("id_peca", 0),
                "id_servico": p.get("id_servico", 0),
                "codigo_referencia": p.get("codigo_referencia", ""),
                "nome_peca": p.get("nome", ""),
                "fornecedor": p.get("fornecedor", ""),
                "quantidade": p.get("quantidade", p.get("quantidadeEstoque", 0)),
                "custo_unitario": float(p.get("custo_unitario", p.get("precoCusto", 0.0))),
                "preco_venda": float(p.get("preco_venda", 0.0))
            })
        return resultado

    @staticmethod
    def listar_pagamentos():
        db = get_database()
        pagamentos = list(db.pagamentos.find().sort("id_pagamento", -1))
        resultado = []
        for pg in pagamentos:
            resultado.append({
                "id_pagamento": pg.get("id_pagamento", 0),
                "id_pedido": pg.get("id_pedido", 0),
                "cliente": pg.get("cliente", ""),
                "valor_pago": float(pg.get("valor_pago", 0.0)),
                "forma_pagamento": pg.get("forma_pagamento", "PIX"),
                "data_pagamento": pg.get("data_pagamento", datetime.now()),
                "status_pagamento": pg.get("status_pagamento", "Confirmado")
            })
        return resultado
