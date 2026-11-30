import pandas as pd
import streamlit as st
from src.nova_dps.services import dashboard_data as dd
import altair as alt

def barras_horizontais(serie, titulo):
    dados = serie.rename_axis("categoria").reset_index(name="qtd")
    grafico = (
        alt.Chart(dados)
        .mark_bar(color="#4FA3E0")
        .encode(
            x=alt.X("qtd:Q", title=None),
            y=alt.Y("categoria:N", sort="-x", title=None),
            tooltip=["categoria", "qtd"],
        )
        .properties(title=titulo, height=max(180, 35 * len(dados)))
    )
    st.altair_chart(grafico, use_container_width=True)

st.set_page_config(page_title="Nova DPS - Dashboard", layout="wide")
st.title("Painel Executivo & Indicadores")
st.caption("Operação e financeiro da Nova DPS Informática")


def brl(valor):
    return "R$ " + f"{valor:,.2f}".replace(",", "X").replace(".", ",").replace("X", ".")


os_base = dd.marcar_reincidencia(dd.carregar_os())
pecas_base = dd.carregar_pecas()
pag_base = dd.carregar_pagamentos()

with st.sidebar:
    st.header("Filtros")
    minimo = os_base["data_abertura"].min().date()
    maximo = os_base["data_abertura"].max().date()
    periodo = st.date_input("Período", (minimo, maximo), min_value=minimo, max_value=maximo)
    cats = st.multiselect("Categoria do defeito", sorted(os_base["categoria"].unique()))
    tipos = st.multiselect("Tipo de equipamento", sorted(os_base["tipo_equipamento"].dropna().unique()))

os_df = os_base
if len(periodo) == 2:
    ini = pd.Timestamp(periodo[0])
    fim = pd.Timestamp(periodo[1]) + pd.Timedelta(days=1)
    os_df = os_df[(os_df["data_abertura"] >= ini) & (os_df["data_abertura"] < fim)]
if cats:
    os_df = os_df[os_df["categoria"].isin(cats)]
if tipos:
    os_df = os_df[os_df["tipo_equipamento"].isin(tipos)]

ids = set(os_df["id_pedido"])
pecas_df = pecas_base[pecas_base["id_pedido"].isin(ids)]
pag_df = pag_base[pag_base["id_pedido"].isin(ids)]

faturamento = pag_df["valor_pago"].sum()
pago_por_os = pag_df.groupby("id_pedido")["valor_pago"].sum()
mediana_reparo = os_df.loc[os_df["aprovado"] == 1, "valor_final"].median()

c1, c2, c3, c4 = st.columns(4)
c1.metric("Ordens de serviço", len(os_df))
c2.metric("Categoria mais frequente", os_df["categoria"].mode().iat[0] if len(os_df) else "-")
c3.metric("Reincidência (180 dias)", f"{os_df['reincidente'].mean():.1%}" if len(os_df) else "-")
c4.metric("Peças utilizadas", int(pecas_df["quantidade"].sum()))

c5, c6, c7, c8 = st.columns(4)
c5.metric("Faturamento (pago)", brl(faturamento))
c6.metric("Ticket médio (por OS paga)", brl(pago_por_os.mean()) if len(pago_por_os) else "-")
c7.metric("Mediana por reparo (aprovado)", brl(mediana_reparo) if pd.notna(mediana_reparo) else "-")
c8.metric("Custo médio por peça", brl(pecas_df["custo_unitario"].mean()) if len(pecas_df) else "-")

barras_horizontais(os_df["categoria"].value_counts(), "Atendimentos por categoria do defeito")
barras_horizontais(os_df["tipo_reparo"].value_counts(), "Tipos de reparo")
barras_horizontais(pecas_df.groupby("tipo_equipamento")["quantidade"].sum(), "Peças utilizadas por tipo de equipamento")

st.divider()
st.subheader("Catálogo técnico de peças (MongoDB)")
try:
    from src.nova_dps.services.catalogo_pecas_service import CatalogoPecasService

    busca = st.text_input("Buscar por nome, palavra-chave ou sintoma")
    if busca:
        docs = CatalogoPecasService.buscar_por_texto(busca)
    else:
        docs = CatalogoPecasService.listar_pecas()
    cat = pd.DataFrame(docs)
    if len(cat):
        vista = pd.DataFrame({
            "peca_id": cat["peca_id"],
            "nome": cat["nome"],
            "categoria": cat["categoria_principal"].map(lambda c: c["categoria_id"]),
            "equipamento": cat["compatibilidade"].map(lambda c: ", ".join(c["tipos_equipamento"])),
            "sintomas": cat["sintomas_associados"].map(len),
            "palavras_chave": cat["palavras_chave"].map(len),
        })
        st.dataframe(vista, use_container_width=True, hide_index=True)
    else:
        st.info("Nenhuma peça encontrada.")
except Exception as erro:
    st.warning(f"Não foi possível ler o catálogo no MongoDB: {erro}")