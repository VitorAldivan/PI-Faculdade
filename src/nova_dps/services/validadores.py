import re

def validar_cpf(cpf: str) -> bool:
    numeros = [int(digito) for digito in re.sub(r'\D', '', cpf)]
    if len(numeros) != 11:
        return False
    if len(set(numeros)) == 1:
        return False
    soma = sum(a * b for a, b in zip(numeros[:9], range(10, 1, -1)))
    digito_1 = (soma * 10 % 11) % 10
    if digito_1 != numeros[9]:
        return False
    soma = sum(a * b for a, b in zip(numeros[:10], range(11, 1, -1)))
    digito_2 = (soma * 10 % 11) % 10
    return digito_2 == numeros[10]

def validar_telefone(telefone: str) -> bool:
    digitos = re.sub(r'\D', '', telefone)
    return len(digitos) in (10, 11)

def validar_email(email: str) -> bool:
    if not email:
        return True
    padrao = r'^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$'
    return bool(re.match(padrao, email.strip()))
