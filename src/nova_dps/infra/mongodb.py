
import os
from pymongo import MongoClient
from dotenv import load_dotenv

load_dotenv()

MONGODB_URI = os.getenv(
    "MONGODB_URI",
    "mongodb://localhost:27017"
)

MONGODB_DATABASE = os.getenv(
    "MONGODB_DATABASE",
    "assistencia_tecnica"
)

cliente_mongodb = MongoClient(
    MONGODB_URI,
    serverSelectionTimeoutMS=3000
)

banco_mongodb = cliente_mongodb[MONGODB_DATABASE]


def testar_conexao():
    try:
        cliente_mongodb.admin.command("ping")
        print("SUCESSO: conexão com MongoDB estabelecida!")
        print("Banco conectado:", MONGODB_DATABASE)
        return True

    except Exception as erro:
        print("ERRO ao conectar com MongoDB:", erro)
        return False
