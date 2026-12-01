
from src.nova_dps.infra.mongodb import banco_mongodb


class CatalogoPecasService:

    @staticmethod
    def listar_pecas():
        """Lista todas as peças do catálogo técnico."""
        colecao = banco_mongodb["catalogo_pecas"]

        return list(
            colecao.find({}, {"_id": 0}).sort("peca_id", 1)
        )

    @staticmethod
    def buscar_por_id(peca_id):
        """Busca uma peça pelo seu identificador."""
        colecao = banco_mongodb["catalogo_pecas"]

        return colecao.find_one(
            {"peca_id": peca_id},
            {"_id": 0}
        )

    @staticmethod
    def buscar_por_categoria(categoria_id):
        """Busca peças de uma categoria específica."""
        colecao = banco_mongodb["catalogo_pecas"]

        return list(
            colecao.find(
                {"categoria_principal.categoria_id": categoria_id},
                {"_id": 0}
            )
        )

    @staticmethod
    def buscar_por_palavra(palavra):
        """Pesquisa peças por nome, palavras-chave ou sintomas."""
        colecao = banco_mongodb["catalogo_pecas"]

        filtro = {
            "$or": [
                {"nome": {"$regex": palavra, "$options": "i"}},
                {"nomes_alternativos": {"$regex": palavra, "$options": "i"}},
                {"palavras_chave": {"$regex": palavra, "$options": "i"}},
                {"sintomas_associados": {"$regex": palavra, "$options": "i"}}
            ]
        }

        return list(colecao.find(filtro, {"_id": 0}))

@staticmethod
def buscar_por_texto(termo):
    """Busca textual com o índice de texto (ignora acento, ordena por relevância)."""
    colecao = banco_mongodb["catalogo_pecas"]

    return list(
        colecao.find(
            {"$text": {"$search": termo}},
            {"_id": 0, "score": {"$meta": "textScore"}}
        ).sort([("score", {"$meta": "textScore"})])
    )