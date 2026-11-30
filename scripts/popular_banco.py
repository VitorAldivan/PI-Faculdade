import os
import sys
import random
from datetime import datetime, timedelta
from faker import Faker

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from src.nova_dps.infra.database import get_database
from src.nova_dps.services.recomendacao_service import RecomendacaoService

fake = Faker('pt_BR')

def inicializar_e_popular(qtd_pedidos=120):
    db = get_database()
    
    qtd_atual = db.ordens_servico.count_documents({})
    if qtd_atual >= qtd_pedidos:
        return

    bairros_sp = ['Ipiranga', 'Sacomã', 'Cursino', 'Vila Mariana', 'Mooca', 'Tatuapé', 'Jabaquara', 'Bela Vista', 'Saúde', 'Pinheiros']
    tecnicos = ['Carlos Eduardo', 'Jonny Araujo', 'Matheus Ferrari', 'Wellingtton Lima', 'Luiz Enrique', 'Marcos Técnico']
    
    equipamentos = [
        ('Notebook', ['Dell Inspiron 15', 'Lenovo ThinkPad E14', 'Acer Aspire 5', 'Acer Nitro 5', 'HP Pavilion 14', 'Lenovo IdeaPad 3', 'Asus VivoBook 15']),
        ('Desktop', ['PC Gamer Ryzen 5 5600', 'Workstation Intel i7 12700', 'PC Caixa PDV Core i3', 'Lenovo ThinkCentre M70q', 'Dell OptiPlex 7090']),
        ('Servidor', ['Dell PowerEdge R440', 'HP ProLiant DL380', 'Lenovo ThinkSystem SR650'])
    ]
    
    falhas = [
        'Bateria não carrega e desliga fora da tomada',
        'Não liga e superaquece na região do conector DC Jack',
        'Cooler fazendo muito barulho e desligando por calor',
        'Tela trincada após queda e display sem vídeo',
        'Lentidão extrema travando ao abrir o disco rígido',
        'Teclado com teclas travadas após respingo de café',
        'Curto-circuito na linha de alimentação de 19V',
        'Computador não liga após queda de energia do bairro'
    ]

    fornecedores = ['Distribuidora Baterias BR', 'TechParts Brasil', 'Ching Chang Chong Equipamentos Ltda', 'Ingram Micro Brasil']

    clientes_existentes = list(db.clientes.find({"ativo": True}))
    clientes_ids = [c["id_cliente"] for c in clientes_existentes]

    ultimo_c = db.clientes.find_one(sort=[("id_cliente", -1)])
    next_c_id = (ultimo_c.get("id_cliente", 0) + 1) if ultimo_c else 1

    if len(clientes_ids) < 50:
        novos_clientes = []
        for i in range(50):
            nome = fake.name()
            novos_clientes.append({
                "id_cliente": next_c_id,
                "nome": nome,
                "cpf_cnpj": fake.cpf(),
                "contato": {"telefone": fake.phone_number(), "email": fake.email()},
                "endereco": {"logradouro": fake.street_address(), "bairro": random.choice(bairros_sp), "cidade": "São Paulo", "cep": "04000-000"},
                "dataCadastro": datetime.now() - timedelta(days=random.randint(30, 200)),
                "ativo": True
            })
            clientes_ids.append(next_c_id)
            next_c_id += 1
        db.clientes.insert_many(novos_clientes)

    data_base = datetime.now() - timedelta(days=180)
    ultimo_p = db.ordens_servico.find_one(sort=[("id_pedido", -1)])
    next_p_id = (ultimo_p.get("id_pedido", 0) + 1) if ultimo_p else 1

    ultimo_s = db.servicos.find_one(sort=[("id_servico", -1)])
    next_s_id = (ultimo_s.get("id_servico", 0) + 1) if ultimo_s else 1

    ultimo_pg = db.pagamentos.find_one(sort=[("id_pagamento", -1)])
    next_pg_id = (ultimo_pg.get("id_pagamento", 0) + 1) if ultimo_pg else 1

    novas_ordens = []
    novos_servicos = []
    novos_pagamentos = []

    for _ in range(qtd_pedidos - qtd_atual):
        cid = random.choice(clientes_ids)
        c_doc = db.clientes.find_one({"id_cliente": cid})
        cnome = c_doc.get("nome", "Cliente") if c_doc else "Cliente"

        tipo_eq, modelos = random.choice(equipamentos)
        modelo = random.choice(modelos)
        falha = random.choice(falhas)
        dt_abertura = data_base + timedelta(days=random.randint(1, 175), hours=random.randint(8, 17))
        status = random.choice(["Pendente", "Em Andamento", "Finalizado", "Finalizado"])

        rec = RecomendacaoService.obter_recomendacao(tipo_eq, modelo, falha)
        custo = rec.get("valor_estimado_mao_de_obra", 150.0)
        prazo = rec.get("prazo_estimado_dias", 2)
        dt_saida = dt_abertura + timedelta(days=prazo) if status == "Finalizado" else None

        novas_ordens.append({
            "id_pedido": next_p_id,
            "id_cliente": cid,
            "cliente_nome": cnome,
            "tipo_equipamento": tipo_eq,
            "modelo_equipamento": modelo,
            "descricaoFalha": falha,
            "categoriaDefeito": rec.get("categoria_defeito", "Geral"),
            "componenteAfetado": rec.get("componente_afetado", "geral"),
            "status": status,
            "dataEntrada": dt_abertura,
            "dataSaida": dt_saida,
            "custoReal": custo,
            "prazoRealDias": prazo,
            "reincidente": False,
            "recomendacoes": [rec],
            "pecasUtilizadas": rec.get("pecas_recomendadas", []),
            "data_abertura": dt_abertura
        })

        novos_servicos.append({
            "id_servico": next_s_id,
            "id_pedido": next_p_id,
            "modelo_equipamento": modelo,
            "tecnico_responsavel": random.choice(tecnicos),
            "tipo_reparo": rec.get("tipo_reparo", "Manutenção"),
            "valor_mao_de_obra": custo,
            "status_servico": status,
            "data_inicio": dt_abertura,
            "data_fim": dt_saida
        })

        if status == "Finalizado":
            novos_pagamentos.append({
                "id_pagamento": next_pg_id,
                "id_pedido": next_p_id,
                "cliente": cnome,
                "valor_pago": custo + random.choice([50.0, 100.0, 150.0, 200.0]),
                "forma_pagamento": random.choice(["PIX", "Cartão de Crédito", "Boleto", "Dinheiro"]),
                "data_pagamento": dt_saida or dt_abertura,
                "status_pagamento": "Confirmado"
            })
            next_pg_id += 1

        next_p_id += 1
        next_s_id += 1

    if novas_ordens:
        db.ordens_servico.insert_many(novas_ordens)
    if novos_servicos:
        db.servicos.insert_many(novos_servicos)
    if novos_pagamentos:
        db.pagamentos.insert_many(novos_pagamentos)

if __name__ == "__main__":
    inicializar_e_popular(120)
