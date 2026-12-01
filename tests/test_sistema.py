import pytest
import time
from src.nova_dps.infra.database import get_database
from src.nova_dps.services.dashboard_service import DashboardService
from src.nova_dps.services.crud_service import CrudService
from src.nova_dps.services.recomendacao_service import RecomendacaoService

def test_conexao_e_colecoes_mongodb():
    db = get_database()
    colecoes = db.list_collection_names()
    obrigatorias = [
        "catalogo_pecas", "clientes", "ordens_servico", "servicos",
        "pecas", "pagamentos", "regras_classificacao", "regras_estimativa",
        "regras_recomendacao", "empresa", "equipamento", "departamento", "software"
    ]
    for c in obrigatorias:
        assert c in colecoes

def test_volume_catalogo_pecas():
    db = get_database()
    total_catalogo = db.catalogo_pecas.count_documents({})
    assert total_catalogo >= 50

def test_sistema_recomendacao_reparo():
    rec_bateria = RecomendacaoService.obter_recomendacao(
        "Notebook", "Dell Inspiron 15", "bateria não carrega desliga fora da tomada"
    )
    assert rec_bateria["componente_afetado"] == "bateria"
    assert rec_bateria["categoria_defeito"] == "Alimentação e Bateria"
    assert rec_bateria["valor_estimado_mao_de_obra"] > 0
    assert rec_bateria["prazo_estimado_dias"] > 0
    assert len(rec_bateria["pecas_recomendadas"]) > 0

    rec_cooler = RecomendacaoService.obter_recomendacao(
        "Notebook", "Acer Nitro 5", "superaquecimento cooler barulhento desligando por calor"
    )
    assert rec_cooler["componente_afetado"] == "cooler"
    assert rec_cooler["categoria_defeito"] == "Arrefecimento Térmico"

    rec_tela = RecomendacaoService.obter_recomendacao(
        "Notebook", "Lenovo IdeaPad", "tela trincada sem imagem display quebrado"
    )
    assert rec_tela["componente_afetado"] == "tela"
    assert rec_tela["categoria_defeito"] == "Display e Vídeo"

def test_calculo_kpis_mongodb():
    kpis = DashboardService.obter_kpis()
    assert kpis["total_pedidos"] > 0
    assert kpis["faturamento_total"] >= 0.0
    assert kpis["ticket_medio"] >= 0.0
    assert kpis["total_clientes"] > 0

def test_fila_servicos_pendentes():
    fila = DashboardService.fila_servicos_pendentes()
    assert isinstance(fila, list)
    if len(fila) > 0:
        primeiro = fila[0]
        assert "id_pedido" in primeiro
        assert "cliente" in primeiro
        assert "modelo_equipamento" in primeiro

def test_crud_cliente_mongodb():
    db = get_database()
    ts = int(time.time() * 1000)
    nome = f"Cliente Teste {ts}"
    cpf = f"{ts % 999:03d}.123.456-78"
    tel = "(11) 98888-7777"
    
    id_c = CrudService.salvar_cliente(nome, cpf, tel, "teste@mongo.com", "Rua das Flores, 50", "Ipiranga")
    assert id_c > 0

    c_banco = db.clientes.find_one({"id_cliente": id_c})
    assert c_banco is not None
    assert c_banco["nome"] == nome
    assert c_banco["ativo"] is True

    CrudService.atualizar_cliente(id_c, nome + " Atualizado", cpf, tel, "novo@mongo.com", "Av Nova, 100", "Centro", "São Paulo")
    c_atualizado = db.clientes.find_one({"id_cliente": id_c})
    assert c_atualizado["nome"] == nome + " Atualizado"

    CrudService.inativar_cliente(id_c)
    c_inativo = db.clientes.find_one({"id_cliente": id_c})
    assert c_inativo["ativo"] is False

def test_abertura_os_com_recomendacao_mongodb():
    db = get_database()
    ts = int(time.time())
    cliente = db.clientes.find_one({"ativo": True})
    id_cliente = cliente["id_cliente"]
    
    id_p = CrudService.salvar_pedido(
        id_cliente,
        "Notebook",
        "Dell Inspiron 15 5510",
        f"Notebook não segura carga na bateria {ts}",
        "Pendente"
    )
    assert id_p > 0

    os_criada = db.ordens_servico.find_one({"id_pedido": id_p})
    assert os_criada is not None
    assert os_criada["componenteAfetado"] == "bateria"
    assert len(os_criada["recomendacoes"]) > 0

    servico_criado = db.servicos.find_one({"id_pedido": id_p})
    assert servico_criado is not None
    assert servico_criado["valor_mao_de_obra"] > 0

    CrudService.atualizar_status_pedido(id_p, "Finalizado")
    os_finalizada = db.ordens_servico.find_one({"id_pedido": id_p})
    assert os_finalizada["status"] == "Finalizado"
