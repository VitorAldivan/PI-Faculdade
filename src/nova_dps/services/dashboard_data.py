import re
import unicodedata
import pandas as pd
from sqlalchemy import text
from src.nova_dps.infra.database import engine

# Palavras-chave sem acento e em minúsculas. A primeira categoria que casar vence.
CATEGORIAS = {
    "CAT-01 Alimentação": ["nao liga", "dc jack", "bateria", "carga"],
    "CAT-02 Placa-mãe": ["curto", "19v", "bios", "placa"],
    "CAT-06 Teclado": ["teclado", "tecla"],
    "CAT-07 Refrigeração": ["superaquec", "esquent"],
    "CAT-08 Vídeo e imagem": ["tela", "imagem", "video", "flat"],
    "CAT-09 Armazenamento": ["ssd", "hd", "lentidao", "nao inicializa"],
}


def _norm(texto):
    texto = unicodedata.normalize("NFD", str(texto).lower())
    return "".join(c for c in texto if unicodedata.category(c) != "Mn")


def classificar(descricao):
    d = _norm(descricao)
    for categoria, termos in CATEGORIAS.items():
        for termo in termos:
            if re.search(r"\b" + re.escape(termo) + r"\b", d):
                return categoria
    return "Não classificada"


def carregar_os():
    sql = text("""
        SELECT p.id_pedido, p.id_cliente, p.tipo_equipamento, p.descricao_falha,
               p.data_abertura, p.status_pedido,
               s.tipo_reparo, s.status_servico,
               o.valor_final, o.aprovado
        FROM pedido p
        LEFT JOIN servico s ON s.id_pedido = p.id_pedido
        LEFT JOIN orcamento o ON o.id_pedido = p.id_pedido
    """)
    df = pd.read_sql(sql, engine, parse_dates=["data_abertura"])
    df = df.drop_duplicates("id_pedido")
    df["categoria"] = df["descricao_falha"].map(classificar)
    return df


def marcar_reincidencia(os_df, dias=180):
    """Reincidente = mesmo cliente e mesma categoria, retorno em até `dias` após a OS anterior."""
    df = os_df.sort_values(["id_cliente", "categoria", "data_abertura"]).copy()
    anterior = df.groupby(["id_cliente", "categoria"])["data_abertura"].shift()
    df["reincidente"] = (df["data_abertura"] - anterior).dt.days.le(dias)
    return df.sort_index()


def carregar_pecas():
    sql = text("""
        SELECT pc.id_peca, p.id_pedido, p.tipo_equipamento,
               pc.nome_peca, pc.quantidade, pc.custo_unitario, pc.preco_venda
        FROM peca pc
        JOIN servico s ON s.id_servico = pc.id_servico
        JOIN pedido p ON p.id_pedido = s.id_pedido
    """)
    return pd.read_sql(sql, engine)


def carregar_pagamentos():
    sql = text("""
        SELECT id_pedido, valor_pago, forma_pagamento, data_pagamento
        FROM pagamento
        WHERE status_pagamento = 'Confirmado'
    """)
    return pd.read_sql(sql, engine, parse_dates=["data_pagamento"])