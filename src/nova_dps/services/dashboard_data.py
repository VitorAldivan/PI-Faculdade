import re
import unicodedata

import pandas as pd

from src.nova_dps.infra.mongodb import banco_mongodb

# Palavras-chave sem acento e em minúsculas. A primeira categoria que casar vence.
# A busca é por início de palavra (ex.: "esquent" casa "esquenta").
CATEGORIAS = {
    "CAT-01 Alimentação, energia e carregamento": ["nao liga", "nao carrega", "carregador", "bateria", "dc jack", "carga", "fonte", "queda de energia"],
    "CAT-02 Placa-mãe e componentes eletrônicos": ["curto", "19v", "bios", "placa"],
    "CAT-03 Portas, conectores e comunicação": ["conector", "usb", "hdmi", "rj45", "wifi", "wi-fi", "bluetooth"],
    "CAT-04 Estrutura, carcaça e componentes mecânicos": ["carcaca", "dobradica", "tampa", "carenagem", "trinca na carcaca"],
    "CAT-05 Componentes adicionais e periféricos internos": ["webcam", "microfone", "alto-falante", "alto falante", "som", "audio"],
    "CAT-06 Teclado, touchpad e controles": ["teclado", "tecla", "touchpad", "respingo"],
    "CAT-07 Refrigeração e controle térmico": ["superaquec", "esquent", "cooler", "ventoinha", "calor", "desliga sozinho", "barulho"],
    "CAT-08 Vídeo e imagem": ["tela", "imagem", "video", "display", "flat", "backlight"],
    "CAT-09 Armazenamento e memória": ["ssd", "hd", "disco", "memoria", "lento", "lentidao", "travando", "virus", "formatar", "formatacao", "sistema", "windows", "nao inicializa"],
}

# Status que indicam orçamento aprovado (entra na mediana por reparo).
STATUS_APROVADO = {"FINALIZADA", "EM_EXECUCAO"}


def _norm(texto):
    texto = unicodedata.normalize("NFD", str(texto).lower())
    return "".join(c for c in texto if unicodedata.category(c) != "Mn")


def classificar(descricao):
    d = _norm(descricao)
    for categoria, termos in CATEGORIAS.items():
        for termo in termos:
            if re.search(r"\b" + re.escape(termo), d):
                return categoria
    return "Não classificada"


def _id_os(doc):
    return doc.get("id_pedido", str(doc["_id"]))


def _mapa_tipo_aparelho():
    """Tipo do equipamento vem do cadastro de aparelhos quando a OS não traz o campo."""
    return {
        a["_id"]: str(a.get("tipo", "")).capitalize()
        for a in banco_mongodb["aparelhos"].find({}, {"tipo": 1})
    }


def _ordens():
    return list(banco_mongodb["ordens_servico"].find({}))


def carregar_os():
    tipos = _mapa_tipo_aparelho()
    linhas = []
    for d in _ordens():
        linhas.append({
            "id_pedido": _id_os(d),
            "id_cliente": str(d.get("clienteId")),
            "tipo_equipamento": d.get("tipo_equipamento") or tipos.get(d.get("aparelhoId")),
            "modelo_equipamento": d.get("modelo_equipamento"),
            "descricao_falha": d.get("descricaoFalha", ""),
            "data_abertura": pd.to_datetime(d.get("dataEntrada")),
            "status_pedido": d.get("status"),
            # Não existe tipo de reparo no Mongo: usa o componente afetado.
            "tipo_reparo": d.get("componenteAfetado") or "Não informado",
            "aprovado": 1 if d.get("status") in STATUS_APROVADO else 0,
            "valor_final": d.get("custoReal"),
        })
    df = pd.DataFrame(linhas)
    if df.empty:
        return df
    df["categoria"] = df["descricao_falha"].map(classificar)
    return df.drop_duplicates("id_pedido")


def marcar_reincidencia(os_df, dias=180):
    """Reincidente = mesmo cliente e mesma categoria, retorno em até `dias` após a OS anterior."""
    if os_df.empty:
        os_df["reincidente"] = pd.Series(dtype=bool)
        return os_df
    df = os_df.sort_values(["id_cliente", "categoria", "data_abertura"]).copy()
    anterior = df.groupby(["id_cliente", "categoria"])["data_abertura"].shift()
    df["reincidente"] = (df["data_abertura"] - anterior).dt.days.le(dias)
    return df.sort_index()


def carregar_pecas():
    colunas = ["id_pedido", "tipo_equipamento", "nome_peca", "quantidade", "custo_unitario"]
    tipos = _mapa_tipo_aparelho()
    linhas = []
    for d in _ordens():
        tipo = d.get("tipo_equipamento") or tipos.get(d.get("aparelhoId"))
        for p in d.get("pecasUtilizadas") or []:
            linhas.append({
                "id_pedido": _id_os(d),
                "tipo_equipamento": tipo,
                "nome_peca": p.get("nome"),
                "quantidade": p.get("quantidade", 1),
                "custo_unitario": p.get("valor"),
            })
    return pd.DataFrame(linhas, columns=colunas)


def carregar_pagamentos():
    """Faturamento = custo real das OS finalizadas (o Mongo não tem tabela de pagamentos)."""
    colunas = ["id_pedido", "valor_pago"]
    linhas = [
        {"id_pedido": _id_os(d), "valor_pago": d["custoReal"]}
        for d in _ordens()
        if d.get("status") == "FINALIZADA" and d.get("custoReal") is not None
    ]
    return pd.DataFrame(linhas, columns=colunas)
