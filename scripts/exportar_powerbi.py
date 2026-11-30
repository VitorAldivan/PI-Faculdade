import os
import sys

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

import pandas as pd
from src.nova_dps.infra.database import get_database

def exportar_para_powerbi(output_dir="docs/06_bi_powerbi"):
    os.makedirs(output_dir, exist_ok=True)
    db = get_database()

    clientes = list(db.clientes.find({}, {"_id": 0}))
    for c in clientes:
        contato = c.pop("contato", {}) or {}
        endereco = c.pop("endereco", {}) or {}
        c["telefone"] = contato.get("telefone", "")
        c["email"] = contato.get("email", "")
        c["logradouro"] = endereco.get("logradouro", "")
        c["bairro"] = endereco.get("bairro", "")
        c["cidade"] = endereco.get("cidade", "São Paulo")
        c["uf"] = endereco.get("uf", "SP")
    pd.DataFrame(clientes).to_csv(os.path.join(output_dir, "dim_cliente.csv"), index=False, encoding="utf-8")

    ordens = list(db.ordens_servico.find({}, {"_id": 0}))
    for o in ordens:
        o.pop("recomendacoes", None)
        o.pop("pecasUtilizadas", None)
        o["status_pedido"] = o.get("status", "Pendente")
    pd.DataFrame(ordens).to_csv(os.path.join(output_dir, "dim_pedido.csv"), index=False, encoding="utf-8")

    servicos = list(db.servicos.find({}, {"_id": 0}))
    pd.DataFrame(servicos).to_csv(os.path.join(output_dir, "fato_servico.csv"), index=False, encoding="utf-8")

    pagamentos = list(db.pagamentos.find({}, {"_id": 0}))
    pd.DataFrame(pagamentos).to_csv(os.path.join(output_dir, "fato_pagamento.csv"), index=False, encoding="utf-8")

    pecas = list(db.pecas.find({}, {"_id": 0}))
    pd.DataFrame(pecas).to_csv(os.path.join(output_dir, "fato_peca.csv"), index=False, encoding="utf-8")

if __name__ == "__main__":
    exportar_para_powerbi()
