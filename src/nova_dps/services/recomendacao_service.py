import re
from src.nova_dps.infra.database import get_database

class RecomendacaoService:
    @staticmethod
    def identificar_marca(texto):
        marcas = ["Dell", "Lenovo", "Acer", "HP", "Samsung", "Apple", "Asus", "Positivo", "Avell", "LG"]
        texto_lower = (texto or "").lower()
        for m in marcas:
            if m.lower() in texto_lower:
                return m
        return "Genérica"

    @classmethod
    def obter_recomendacao(cls, tipo_equipamento, modelo_equipamento, descricao_falha):
        db = get_database()
        falha_lower = (descricao_falha or "").strip().lower()
        modelo_str = (modelo_equipamento or "").strip()
        tipo_str = (tipo_equipamento or "").strip().lower()
        marca = cls.identificar_marca(modelo_str + " " + falha_lower)

        regras = list(db.regras_classificacao.find({"ativo": True}))
        melhor_regra = None
        maior_pontuacao = -1

        for r in regras:
            pts = 0
            for kw in r.get("palavrasChave", []):
                if kw.lower() in falha_lower:
                    pts += 1
            if pts > 0:
                score = pts * r.get("prioridade", 1)
                if score > maior_pontuacao:
                    maior_pontuacao = score
                    melhor_regra = r

        if melhor_regra:
            categoria_defeito = melhor_regra.get("categoriaDefeito", "Diagnóstico Geral")
            componente_afetado = melhor_regra.get("componente", "geral")
        else:
            categoria_defeito = "Avaliação Técnica em Bancada"
            componente_afetado = "placa-mãe" if "liga" in falha_lower else "geral"

        filtro_peca = {}
        if componente_afetado != "geral":
            filtro_peca["integracao_projeto.componente_afetado"] = re.compile(componente_afetado, re.IGNORECASE)
        
        pecas_cursor = list(db.catalogo_pecas.find(filtro_peca).limit(3))
        if not pecas_cursor:
            palavras = [p for p in re.split(r"\s+", falha_lower) if len(p) >= 4]
            if palavras:
                pecas_cursor = list(db.catalogo_pecas.find({
                    "palavras_chave": {"$in": palavras}
                }).limit(3))

        pecas_recomendadas = []
        testes_recomendados = []
        solucoes_possiveis = []
        falhas_comuns = []

        for p in pecas_cursor:
            pecas_recomendadas.append({
                "peca_id": p.get("peca_id"),
                "nome": p.get("nome"),
                "tipo": p.get("tipo_componente")
            })
            for t in p.get("testes_diagnosticos", []):
                teste_nome = t.get("teste")
                if teste_nome and teste_nome not in testes_recomendados:
                    testes_recomendados.append(teste_nome)
            for s in p.get("manutencao", {}).get("possiveis_solucoes", []):
                if s and s not in solucoes_possiveis:
                    solucoes_possiveis.append(s)
            for fc in p.get("falhas_comuns", []):
                if fc and fc not in falhas_comuns:
                    falhas_comuns.append(fc)

        regra_est = db.regras_estimativa.find_one({
            "componente": componente_afetado,
            "marca": {"$in": [marca, "Genérica", "Todas"]}
        })
        if not regra_est:
            regra_est = db.regras_estimativa.find_one({"componente": componente_afetado})

        custo_estimado = float(regra_est["custoMedio"]) if regra_est else 140.0
        prazo_estimado = int(regra_est["prazoMedioDias"]) if regra_est else 2

        regra_rec = db.regras_recomendacao.find_one({"componente": componente_afetado})
        orientacao_preventiva = regra_rec.get("texto") if regra_rec else "Revisão preventiva semestral recomendada."

        if solucoes_possiveis:
            solucao = solucoes_possiveis[0]
            tipo_reparo = solucao.split(";")[0][:60]
        elif regra_rec:
            solucao = regra_rec.get("texto", "Inspeção e reparo do circuito afetado.")
            tipo_reparo = f"Reparo de {componente_afetado.capitalize()}"
        else:
            solucao = "Análise detalhada de circuitos e substituição preventiva de componentes."
            tipo_reparo = "Diagnóstico Eletrônico Especializado"

        diagnostico_provavel = (
            f"Análise preliminar aponta falha associada a {componente_afetado} ({categoria_defeito})."
        )

        return {
            "categoria_defeito": categoria_defeito,
            "componente_afetado": componente_afetado,
            "diagnostico_provavel": diagnostico_provavel,
            "tipo_reparo": tipo_reparo,
            "solucao_recomendada": solucao,
            "pecas_recomendadas": pecas_recomendadas,
            "testes_recomendados": testes_recomendados[:3],
            "valor_estimado_mao_de_obra": custo_estimado,
            "prazo_estimado_dias": prazo_estimado,
            "orientacao_preventiva": orientacao_preventiva
        }
