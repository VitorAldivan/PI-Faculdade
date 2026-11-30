import os
import re
import json
from datetime import datetime
from pymongo import MongoClient

_client = None
_db = None

def get_database():
    global _client, _db
    if _db is not None:
        return _db
    
    uri = os.getenv("MONGODB_URI", "mongodb://localhost:27017")
    try:
        client = MongoClient(uri, serverSelectionTimeoutMS=800)
        client.server_info()
        _client = client
        _db = _client["assistencia_tecnica"]
    except Exception:
        import mongomock
        _client = mongomock.MongoClient()
        _db = _client["assistencia_tecnica"]
        
    inicializar_dados(_db)
    return _db

def inicializar_dados(db):
    if db.catalogo_pecas.count_documents({}) == 0:
        caminho_catalogo = os.path.join(
            os.path.dirname(__file__), "..", "..", "..", "scripts", "mongo", "02_populacao_catalogo.js"
        )
        if os.path.exists(caminho_catalogo):
            try:
                with open(caminho_catalogo, "r", encoding="utf-8") as f:
                    conteudo = f.read()
                m = re.search(r"const documentos = (\[.*?\]);\s*documentos\.forEach", conteudo, re.DOTALL)
                if m:
                    docs = json.loads(m.group(1))
                    for d in docs:
                        if "rastreabilidade" in d:
                            for campo in ["data_criacao", "data_atualizacao"]:
                                val = d["rastreabilidade"].get(campo)
                                if isinstance(val, dict) and "$date" in val:
                                    d["rastreabilidade"][campo] = datetime.fromisoformat(val["$date"].replace("Z", "+00:00"))
                    db.catalogo_pecas.insert_many(docs)
            except Exception:
                pass

    if db.regras_classificacao.count_documents({}) == 0:
        db.regras_classificacao.insert_many([
            {"palavrasChave": ["bateria", "não carrega", "nao carrega", "viciada", "inchada", "desliga fora da tomada", "só liga na tomada"], "categoriaDefeito": "Alimentação e Bateria", "componente": "bateria", "prioridade": 10, "ativo": True},
            {"palavrasChave": ["conector", "jack", "dc jack", "mau contato carregador", "plugue frouxo", "faísca", "faisca"], "categoriaDefeito": "Conector e Entrada DC", "componente": "conector de carga", "prioridade": 9, "ativo": True},
            {"palavrasChave": ["fonte", "atx", "não liga", "nao liga", "sem sinal", "cheiro de queimado", "estalo"], "categoriaDefeito": "Fonte de Alimentação", "componente": "fonte", "prioridade": 10, "ativo": True},
            {"palavrasChave": ["cooler", "ventoinha", "superaquecimento", "aquecendo", "esquentando", "desliga por calor", "barulho no cooler"], "categoriaDefeito": "Arrefecimento Térmico", "componente": "cooler", "prioridade": 8, "ativo": True},
            {"palavrasChave": ["pasta térmica", "pasta termica", "temperatura alta", "thermal throttling"], "categoriaDefeito": "Arrefecimento Térmico", "componente": "pasta térmica", "prioridade": 7, "ativo": True},
            {"palavrasChave": ["tela", "display", "lcd", "led", "trincada", "quebrada", "sem vídeo", "sem video", "linhas na tela", "tela preta"], "categoriaDefeito": "Display e Vídeo", "componente": "tela", "prioridade": 9, "ativo": True},
            {"palavrasChave": ["cabo flat", "flat", "pisca ao mexer a tampa", "imagem falha"], "categoriaDefeito": "Display e Vídeo", "componente": "cabo flat", "prioridade": 8, "ativo": True},
            {"palavrasChave": ["teclado", "tecla falhando", "tecla presa", "líquido no teclado", "digitando sozinho"], "categoriaDefeito": "Periféricos e Entrada", "componente": "teclado", "prioridade": 8, "ativo": True},
            {"palavrasChave": ["touchpad", "cursor travado", "trackpad"], "categoriaDefeito": "Periféricos e Entrada", "componente": "touchpad", "prioridade": 7, "ativo": True},
            {"palavrasChave": ["memória", "ram", "bips", "tela azul", "travamento", "dram"], "categoriaDefeito": "Memória e Processamento", "componente": "memória ram", "prioridade": 9, "ativo": True},
            {"palavrasChave": ["ssd", "hd", "disco", "lentidão extrema", "smart", "não reconhece disco", "bad block"], "categoriaDefeito": "Armazenamento", "componente": "ssd", "prioridade": 9, "ativo": True},
            {"palavrasChave": ["placa-mãe", "placa mae", "curto", "não dá vídeo", "bga", "chipset", "sem alimentação"], "categoriaDefeito": "Placa-Mãe e Eletrônica", "componente": "placa-mãe", "prioridade": 10, "ativo": True},
            {"palavrasChave": ["bios", "corrompida", "loop de boot", "não salva hora", "bateria cmos"], "categoriaDefeito": "Firmware e BIOS", "componente": "bios", "prioridade": 8, "ativo": True},
            {"palavrasChave": ["dobradiça", "dobradica", "carcaça quebrada", "tampa solta"], "categoriaDefeito": "Estrutura Mecânica", "componente": "dobradiça", "prioridade": 7, "ativo": True},
            {"palavrasChave": ["formatação", "formatar", "sistema corrompido", "vírus", "lentidão de software"], "categoriaDefeito": "Software e Sistema", "componente": "sistema operacional", "prioridade": 6, "ativo": True}
        ])

    if db.regras_estimativa.count_documents({}) == 0:
        db.regras_estimativa.insert_many([
            {"componente": "bateria", "marca": "Dell", "custoMedio": 180.0, "prazoMedioDias": 2, "quantidadeOS": 45, "ativo": True, "atualizadaEm": datetime.now()},
            {"componente": "bateria", "marca": "Lenovo", "custoMedio": 170.0, "prazoMedioDias": 2, "quantidadeOS": 38, "ativo": True, "atualizadaEm": datetime.now()},
            {"componente": "bateria", "marca": "Acer", "custoMedio": 160.0, "prazoMedioDias": 2, "quantidadeOS": 32, "ativo": True, "atualizadaEm": datetime.now()},
            {"componente": "bateria", "marca": "HP", "custoMedio": 175.0, "prazoMedioDias": 2, "quantidadeOS": 29, "ativo": True, "atualizadaEm": datetime.now()},
            {"componente": "bateria", "marca": "Samsung", "custoMedio": 165.0, "prazoMedioDias": 2, "quantidadeOS": 20, "ativo": True, "atualizadaEm": datetime.now()},
            {"componente": "bateria", "marca": "Apple", "custoMedio": 350.0, "prazoMedioDias": 3, "quantidadeOS": 15, "ativo": True, "atualizadaEm": datetime.now()},
            {"componente": "conector de carga", "marca": "Dell", "custoMedio": 150.0, "prazoMedioDias": 1, "quantidadeOS": 25, "ativo": True, "atualizadaEm": datetime.now()},
            {"componente": "conector de carga", "marca": "Lenovo", "custoMedio": 140.0, "prazoMedioDias": 1, "quantidadeOS": 22, "ativo": True, "atualizadaEm": datetime.now()},
            {"componente": "conector de carga", "marca": "Acer", "custoMedio": 140.0, "prazoMedioDias": 1, "quantidadeOS": 19, "ativo": True, "atualizadaEm": datetime.now()},
            {"componente": "conector de carga", "marca": "HP", "custoMedio": 150.0, "prazoMedioDias": 1, "quantidadeOS": 18, "ativo": True, "atualizadaEm": datetime.now()},
            {"componente": "fonte", "marca": "Genérica", "custoMedio": 90.0, "prazoMedioDias": 1, "quantidadeOS": 40, "ativo": True, "atualizadaEm": datetime.now()},
            {"componente": "cooler", "marca": "Dell", "custoMedio": 120.0, "prazoMedioDias": 1, "quantidadeOS": 30, "ativo": True, "atualizadaEm": datetime.now()},
            {"componente": "cooler", "marca": "Lenovo", "custoMedio": 110.0, "prazoMedioDias": 1, "quantidadeOS": 27, "ativo": True, "atualizadaEm": datetime.now()},
            {"componente": "tela", "marca": "Dell", "custoMedio": 220.0, "prazoMedioDias": 2, "quantidadeOS": 35, "ativo": True, "atualizadaEm": datetime.now()},
            {"componente": "tela", "marca": "Lenovo", "custoMedio": 200.0, "prazoMedioDias": 2, "quantidadeOS": 28, "ativo": True, "atualizadaEm": datetime.now()},
            {"componente": "tela", "marca": "Acer", "custoMedio": 190.0, "prazoMedioDias": 2, "quantidadeOS": 26, "ativo": True, "atualizadaEm": datetime.now()},
            {"componente": "placa-mãe", "marca": "Dell", "custoMedio": 380.0, "prazoMedioDias": 4, "quantidadeOS": 50, "ativo": True, "atualizadaEm": datetime.now()},
            {"componente": "placa-mãe", "marca": "Lenovo", "custoMedio": 350.0, "prazoMedioDias": 4, "quantidadeOS": 42, "ativo": True, "atualizadaEm": datetime.now()},
            {"componente": "placa-mãe", "marca": "Acer", "custoMedio": 330.0, "prazoMedioDias": 4, "quantidadeOS": 38, "ativo": True, "atualizadaEm": datetime.now()},
            {"componente": "ssd", "marca": "Kingston", "custoMedio": 100.0, "prazoMedioDias": 1, "quantidadeOS": 65, "ativo": True, "atualizadaEm": datetime.now()},
            {"componente": "memória ram", "marca": "Kingston", "custoMedio": 80.0, "prazoMedioDias": 1, "quantidadeOS": 55, "ativo": True, "atualizadaEm": datetime.now()},
            {"componente": "teclado", "marca": "Dell", "custoMedio": 130.0, "prazoMedioDias": 2, "quantidadeOS": 24, "ativo": True, "atualizadaEm": datetime.now()},
            {"componente": "sistema operacional", "marca": "Todas", "custoMedio": 120.0, "prazoMedioDias": 1, "quantidadeOS": 80, "ativo": True, "atualizadaEm": datetime.now()}
        ])

    if db.regras_recomendacao.count_documents({}) == 0:
        db.regras_recomendacao.insert_many([
            {"categoriaDefeito": "Alimentação e Bateria", "componente": "bateria", "texto": "Substituição do pack de bateria de lítio por modelo compatível e calibração de ciclos de carga.", "mesesSugeridos": 24, "servicoProdutoRelacionado": "Bateria Li-ion", "ativo": True},
            {"categoriaDefeito": "Conector e Entrada DC", "componente": "conector de carga", "texto": "Ressolda ou troca de módulo DC Jack com conector proprietário testado em bancada.", "mesesSugeridos": 12, "servicoProdutoRelacionado": "Jack DC", "ativo": True},
            {"categoriaDefeito": "Fonte de Alimentação", "componente": "fonte", "texto": "Substituição por fonte ATX com PFC ativo e certificação 80 Plus para estabilidade de tensão.", "mesesSugeridos": 36, "servicoProdutoRelacionado": "Fonte ATX", "ativo": True},
            {"categoriaDefeito": "Arrefecimento Térmico", "componente": "cooler", "texto": "Limpeza ultrassônica de dissipador, troca de ventoinha e aplicação de pasta térmica de prata.", "mesesSugeridos": 12, "servicoProdutoRelacionado": "Limpeza e Troca de Pasta Térmica", "ativo": True},
            {"categoriaDefeito": "Display e Vídeo", "componente": "tela", "texto": "Troca do display LCD/LED e teste de integridade do cabo flat na articulação da carcaça.", "mesesSugeridos": 36, "servicoProdutoRelacionado": "Tela LED/LCD", "ativo": True},
            {"categoriaDefeito": "Placa-Mãe e Eletrônica", "componente": "placa-mãe", "texto": "Reparo eletrônico em nível de circuito (SMD/BGA), substituição de MOSFETs e gravação de BIOS.", "mesesSugeridos": 24, "servicoProdutoRelacionado": "Reparo de Placa-Mãe", "ativo": True},
            {"categoriaDefeito": "Armazenamento", "componente": "ssd", "texto": "Instalação de SSD NVMe ou SATA com clonagem/backup de segurança dos dados do cliente.", "mesesSugeridos": 48, "servicoProdutoRelacionado": "SSD de Alta Performance", "ativo": True},
            {"categoriaDefeito": "Periféricos e Entrada", "componente": "teclado", "texto": "Substituição do teclado e limpeza dos contatos internos da carcaça.", "mesesSugeridos": 24, "servicoProdutoRelacionado": "Teclado de Reposição", "ativo": True},
            {"categoriaDefeito": "Software e Sistema", "componente": "sistema operacional", "texto": "Formatação limpa com instalação de drivers oficiais e otimização de inicialização.", "mesesSugeridos": 12, "servicoProdutoRelacionado": "Formatação e Otimização", "ativo": True}
        ])

    if db.clientes.count_documents({}) == 0:
        c1 = db.clientes.insert_one({
            "id_cliente": 1,
            "nome": "Ana Clara Mendes",
            "cpf_cnpj": "123.456.789-00",
            "contato": {"telefone": "(11) 98765-4321", "email": "ana.mendes@email.com"},
            "endereco": {"logradouro": "Av. Paulista, 1500", "bairro": "Bela Vista", "cidade": "São Paulo", "cep": "01310-100"},
            "dataCadastro": datetime(2026, 1, 10, 10, 0),
            "ativo": True
        })
        c2 = db.clientes.insert_one({
            "id_cliente": 2,
            "nome": "Tech Soluções Ltda",
            "cpf_cnpj": "12.345.678/0001-90",
            "contato": {"telefone": "(11) 3456-7890", "email": "contato@techsolucoes.com.br"},
            "endereco": {"logradouro": "Rua Funchal, 418", "bairro": "Vila Olímpia", "cidade": "São Paulo", "cep": "04551-060"},
            "dataCadastro": datetime(2026, 1, 15, 14, 30),
            "ativo": True
        })
        c3 = db.clientes.insert_one({
            "id_cliente": 3,
            "nome": "Bruno Henrique Santos",
            "cpf_cnpj": "234.567.890-11",
            "contato": {"telefone": "(11) 97654-3210", "email": "bruno.santos@email.com"},
            "endereco": {"logradouro": "Rua Vergueiro, 3000", "bairro": "Vila Mariana", "cidade": "São Paulo", "cep": "04102-000"},
            "dataCadastro": datetime(2026, 2, 1, 9, 15),
            "ativo": True
        })
        c4 = db.clientes.insert_one({
            "id_cliente": 4,
            "nome": "Mariana Silva Oliveira",
            "cpf_cnpj": "345.678.901-22",
            "contato": {"telefone": "(11) 96543-2109", "email": "mariana.silva@email.com"},
            "endereco": {"logradouro": "Rua Domingos de Morais, 1200", "bairro": "Vila Mariana", "cidade": "São Paulo", "cep": "04010-100"},
            "dataCadastro": datetime(2026, 2, 10, 11, 0),
            "ativo": True
        })
        c5 = db.clientes.insert_one({
            "id_cliente": 5,
            "nome": "Padaria e Café Central",
            "cpf_cnpj": "23.456.789/0001-01",
            "contato": {"telefone": "(11) 2345-6789", "email": "financeiro@cafecentral.com.br"},
            "endereco": {"logradouro": "Rua do Ipiranga, 450", "bairro": "Ipiranga", "cidade": "São Paulo", "cep": "04201-000"},
            "dataCadastro": datetime(2026, 2, 20, 16, 45),
            "ativo": True
        })

        db.ordens_servico.insert_many([
            {
                "id_pedido": 1,
                "id_cliente": 1,
                "cliente_nome": "Ana Clara Mendes",
                "tipo_equipamento": "Notebook",
                "modelo_equipamento": "Dell Inspiron 15 5510",
                "descricaoFalha": "Bateria não carrega fora da tomada e esquenta",
                "categoriaDefeito": "Alimentação e Bateria",
                "componenteAfetado": "bateria",
                "status": "Finalizado",
                "dataEntrada": datetime(2026, 2, 15, 9, 0),
                "dataSaida": datetime(2026, 2, 17, 17, 0),
                "custoReal": 380.0,
                "prazoRealDias": 2,
                "reincidente": False,
                "recomendacoes": [
                    {
                        "tipo_reparo": "Substituição de bateria interna Li-ion",
                        "solucao": "Troca da bateria interna e calibração de ciclos",
                        "pecas_sugeridas": ["PEC-0001"],
                        "estimativa_mao_de_obra": 180.0,
                        "prazo_dias": 2
                    }
                ],
                "data_abertura": datetime(2026, 2, 15, 9, 0)
            },
            {
                "id_pedido": 2,
                "id_cliente": 2,
                "cliente_nome": "Tech Soluções Ltda",
                "tipo_equipamento": "Desktop",
                "modelo_equipamento": "Lenovo ThinkCentre M70q",
                "descricaoFalha": "Lentidão extrema e travamento ao abrir o Windows",
                "categoriaDefeito": "Armazenamento",
                "componenteAfetado": "ssd",
                "status": "Finalizado",
                "dataEntrada": datetime(2026, 2, 20, 10, 30),
                "dataSaida": datetime(2026, 2, 21, 16, 0),
                "custoReal": 420.0,
                "prazoRealDias": 1,
                "reincidente": False,
                "recomendacoes": [
                    {
                        "tipo_reparo": "Upgrade para SSD NVMe e Clonagem",
                        "solucao": "Substituição de HD antigo por SSD NVMe 500GB",
                        "pecas_sugeridas": ["PEC-0044"],
                        "estimativa_mao_de_obra": 120.0,
                        "prazo_dias": 1
                    }
                ],
                "data_abertura": datetime(2026, 2, 20, 10, 30)
            },
            {
                "id_pedido": 3,
                "id_cliente": 3,
                "cliente_nome": "Bruno Henrique Santos",
                "tipo_equipamento": "Notebook",
                "modelo_equipamento": "Acer Nitro 5 AN515",
                "descricaoFalha": "Cooler fazendo muito barulho e desligando por calor",
                "categoriaDefeito": "Arrefecimento Térmico",
                "componenteAfetado": "cooler",
                "status": "Em Andamento",
                "dataEntrada": datetime(2026, 3, 1, 14, 0),
                "dataSaida": None,
                "custoReal": 260.0,
                "prazoRealDias": 2,
                "reincidente": False,
                "recomendacoes": [
                    {
                        "tipo_reparo": "Limpeza técnica e troca de ventoinha",
                        "solucao": "Desobstrução de aletas e aplicação de pasta térmica",
                        "pecas_sugeridas": ["PEC-0036"],
                        "estimativa_mao_de_obra": 160.0,
                        "prazo_dias": 2
                    }
                ],
                "data_abertura": datetime(2026, 3, 1, 14, 0)
            },
            {
                "id_pedido": 4,
                "id_cliente": 4,
                "cliente_nome": "Mariana Silva Oliveira",
                "tipo_equipamento": "Notebook",
                "modelo_equipamento": "Lenovo IdeaPad 3",
                "descricaoFalha": "Caiu no chão, tela trincou e não exibe imagem",
                "categoriaDefeito": "Display e Vídeo",
                "componenteAfetado": "tela",
                "status": "Pendente",
                "dataEntrada": datetime(2026, 3, 5, 8, 45),
                "dataSaida": None,
                "custoReal": 550.0,
                "prazoRealDias": 3,
                "reincidente": False,
                "recomendacoes": [
                    {
                        "tipo_reparo": "Troca de display LED 15.6 polegadas",
                        "solucao": "Substituição do painel quebrado",
                        "pecas_sugeridas": ["PEC-0021"],
                        "estimativa_mao_de_obra": 200.0,
                        "prazo_dias": 3
                    }
                ],
                "data_abertura": datetime(2026, 3, 5, 8, 45)
            },
            {
                "id_pedido": 5,
                "id_cliente": 5,
                "cliente_nome": "Padaria e Café Central",
                "tipo_equipamento": "Desktop",
                "modelo_equipamento": "PC Caixa PDV Core i3",
                "descricaoFalha": "Computador não liga após queda de energia",
                "categoriaDefeito": "Fonte de Alimentação",
                "componenteAfetado": "fonte",
                "status": "Pendente",
                "dataEntrada": datetime(2026, 3, 6, 11, 20),
                "dataSaida": None,
                "custoReal": 280.0,
                "prazoRealDias": 1,
                "reincidente": False,
                "recomendacoes": [
                    {
                        "tipo_reparo": "Substituição de fonte ATX 500W",
                        "solucao": "Troca da fonte queimada e teste de tensões",
                        "pecas_sugeridas": ["PEC-0003"],
                        "estimativa_mao_de_obra": 90.0,
                        "prazo_dias": 1
                    }
                ],
                "data_abertura": datetime(2026, 3, 6, 11, 20)
            }
        ])

        db.servicos.insert_many([
            {"id_servico": 1, "id_pedido": 1, "modelo_equipamento": "Dell Inspiron 15 5510", "tecnico_responsavel": "Marcos Técnico", "tipo_reparo": "Troca de Bateria Li-ion", "valor_mao_de_obra": 180.0, "status_servico": "Finalizado", "data_inicio": datetime(2026, 2, 15, 11, 0), "data_fim": datetime(2026, 2, 17, 16, 30)},
            {"id_servico": 2, "id_pedido": 2, "modelo_equipamento": "Lenovo ThinkCentre M70q", "tecnico_responsavel": "Marcos Técnico", "tipo_reparo": "Upgrade SSD e Clonagem", "valor_mao_de_obra": 120.0, "status_servico": "Finalizado", "data_inicio": datetime(2026, 2, 20, 11, 0), "data_fim": datetime(2026, 2, 21, 15, 0)},
            {"id_servico": 3, "id_pedido": 3, "modelo_equipamento": "Acer Nitro 5 AN515", "tecnico_responsavel": "Marcos Técnico", "tipo_reparo": "Limpeza Térmica e Ventoinha", "valor_mao_de_obra": 160.0, "status_servico": "Em Andamento", "data_inicio": datetime(2026, 3, 1, 15, 0), "data_fim": None},
            {"id_servico": 4, "id_pedido": 4, "modelo_equipamento": "Lenovo IdeaPad 3", "tecnico_responsavel": "Marcos Técnico", "tipo_reparo": "Substituição de Tela LED", "valor_mao_de_obra": 200.0, "status_servico": "Pendente", "data_inicio": datetime(2026, 3, 5, 9, 0), "data_fim": None},
            {"id_servico": 5, "id_pedido": 5, "modelo_equipamento": "PC Caixa PDV Core i3", "tecnico_responsavel": "Marcos Técnico", "tipo_reparo": "Troca de Fonte ATX", "valor_mao_de_obra": 90.0, "status_servico": "Pendente", "data_inicio": datetime(2026, 3, 6, 12, 0), "data_fim": None}
        ])

        db.pecas.insert_many([
            {"id_peca": 1, "id_servico": 1, "catalogoPecaId": "PEC-0001", "nome": "Bateria Dell Inspiron 5510 54Wh", "codigo_referencia": "BAT-DL-5510", "fornecedor": "Distribuidora Baterias BR", "quantidade": 8, "quantidadeEstoque": 8, "estoqueMinimo": 3, "custo_unitario": 160.0, "precoCusto": 160.0, "preco_venda": 240.0, "ativo": True},
            {"id_peca": 2, "id_servico": 1, "catalogoPecaId": "PEC-0002", "nome": "Carregador Dell 65W 19.5V", "codigo_referencia": "CAR-DL-65W", "fornecedor": "Distribuidora Baterias BR", "quantidade": 15, "quantidadeEstoque": 15, "estoqueMinimo": 5, "custo_unitario": 65.0, "precoCusto": 65.0, "preco_venda": 120.0, "ativo": True},
            {"id_peca": 3, "id_servico": 5, "catalogoPecaId": "PEC-0003", "nome": "Fonte ATX 500W 80 Plus", "codigo_referencia": "PSU-500W-BR", "fornecedor": "Ching Chang Chong Equipamentos", "quantidade": 12, "quantidadeEstoque": 12, "estoqueMinimo": 4, "custo_unitario": 140.0, "precoCusto": 140.0, "preco_venda": 230.0, "ativo": True},
            {"id_peca": 4, "id_servico": 1, "catalogoPecaId": "PEC-0004", "nome": "Conector DC Jack Dell", "codigo_referencia": "DCJ-DL-5500", "fornecedor": "Ching Chang Chong Equipamentos", "quantidade": 20, "quantidadeEstoque": 20, "estoqueMinimo": 5, "custo_unitario": 18.0, "precoCusto": 18.0, "preco_venda": 50.0, "ativo": True},
            {"id_peca": 5, "id_servico": 2, "catalogoPecaId": "PEC-0044", "nome": "SSD Kingston 480GB SATA III", "codigo_referencia": "SSD-KNG-480", "fornecedor": "Ingram Micro Brasil", "quantidade": 25, "quantidadeEstoque": 25, "estoqueMinimo": 6, "custo_unitario": 150.0, "precoCusto": 150.0, "preco_venda": 240.0, "ativo": True},
            {"id_peca": 6, "id_servico": 3, "catalogoPecaId": "PEC-0016", "nome": "Memória DDR4 8GB 3200MHz", "codigo_referencia": "RAM-DDR4-8G", "fornecedor": "Ingram Micro Brasil", "quantidade": 18, "quantidadeEstoque": 18, "estoqueMinimo": 5, "custo_unitario": 110.0, "precoCusto": 110.0, "preco_venda": 180.0, "ativo": True}
        ])

        db.pagamentos.insert_many([
            {"id_pagamento": 1, "id_pedido": 1, "cliente": "Ana Clara Mendes", "valor_pago": 380.0, "forma_pagamento": "PIX", "data_pagamento": datetime(2026, 2, 17, 17, 5), "status_pagamento": "Confirmado"},
            {"id_pagamento": 2, "id_pedido": 2, "cliente": "Tech Soluções Ltda", "valor_pago": 420.0, "forma_pagamento": "Cartão de Crédito", "data_pagamento": datetime(2026, 2, 21, 16, 15), "status_pagamento": "Confirmado"}
        ])

        db.empresa.insert_many([
            {"razão_social": "Microsoft do Brasil Ltda", "cnpj": 123456, "fones": [1150607000, 1150608000], "endereço": "Av. Engenheiro Berrini, 1000 - Brooklin - São Paulo", "tipo_empresa": "Fabricante", "ano_fundação": 1975},
            {"razão_social": "IBM do Brasil Ltda", "cnpj": 789012, "endereço": {"logradouro": "Rua Tutóia", "número": 1157, "bairro": "Vila Mariana", "município": "São Paulo", "UF": "SP", "CEP": "04007-900"}, "fones": [{"ddd": 11, "número": 50312000}], "tipo_empresa": "Fabricante", "ano_fundação": 1911},
            {"razão_social": "Ching Chang Chong Equipamentos Ltda", "cnpj": 33224455, "endereço": "Via Anchieta, 12000 - São Bernardo do Campo - SP", "fones": [1156744000], "tipo_empresa": "Fornecedor", "ano_fundação": 2010}
        ])

        db.software.insert_many([
            {"id": "WIN11", "nome": "Windows 11 Pro", "versão": "23H2", "tipo_softw": "Sistema Operacional", "fabricante_cnpj": 123456},
            {"id": "OFF365", "nome": "Microsoft 365 Business", "versão": "2402", "tipo_softw": "Automação Escritório", "fabricante_cnpj": 123456},
            {"id": "DB2", "nome": "IBM DB2 Enterprise", "versão": "12.1.0", "tipo_softw": "SGBD", "fabricante_cnpj": 789012}
        ])

        db.departamento.insert_many([
            {"id": 10, "nome": "Informática e Manutenção", "centro_custo": "10.2.3", "localização": "Bancada Técnica 1"},
            {"id": 20, "nome": "Administração e Vendas", "centro_custo": "20.1.1", "localização": "Balcão de Atendimento"}
        ])

        db.equipamento.insert_many([
            {
                "num_patrimonio": 100,
                "tipo_eqpto": "Computador",
                "marca": "Lenovo",
                "modelo": "ThinkCentre M70q",
                "num_serie": "LN-M70Q-9988",
                "características": {"processador": "Intel Core i5", "ram": "16GB", "disco": "SSD 512GB"},
                "fornecedor_cnpj": 33224455,
                "deptos_alocação": [
                    {"depto": 10, "dt_alocação": datetime(2025, 1, 10), "dt_retirada": datetime(2026, 3, 11)},
                    {"depto": 20, "dt_alocação": datetime(2026, 3, 12), "dt_retirada": None}
                ],
                "softwares_instalados": [
                    {"softw": "WIN11", "dt_instalação": datetime(2026, 2, 20), "licenca": "WXY-1234"}
                ]
            }
        ])
