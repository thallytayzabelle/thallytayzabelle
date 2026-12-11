# func_cineverse.py
# Arquivo com todas as funções de lógica e I/O (CRUD)

import csv
import os

ARQUIVO = "cineverse.txt"

# --------------------- Inicialização ---------------------
def inicializar_arquivo():
    if not os.path.exists(ARQUIVO):
        with open(ARQUIVO, mode='w', newline='', encoding='utf-8') as file:
            writer = csv.writer(file)
            writer.writerow(["id", "nome", "genero", "ano_lancamento", "avaliacao"])

# --------------------- Verificar ID -----------------------
def verificar_id_existente(id):
    with open(ARQUIVO, mode='r', encoding='utf-8') as file:
        reader = csv.reader(file)
        next(reader)
        for row in reader:
            if row[0] == id:
                return True
    return False

# --------------------- Cadastrar --------------------------
def cadastrar_titulo():
    id = input("ID do título: ").strip()

    if verificar_id_existente(id):
        print("ID já existe. Tente outro.")
        return

    nome = input("Nome do filme/série: ").strip()
    genero = input("Gênero: ").strip()
    ano_lancamento = input("Ano de lançamento: ").strip()
    avaliacao = input("Avaliação (0-10): ").strip()

    if not id or not nome or not genero or not ano_lancamento or not avaliacao:
        print("Campos obrigatórios não podem estar vazios!")
        return

    with open(ARQUIVO, mode='a', newline='', encoding='utf-8') as file:
        writer = csv.writer(file)
        writer.writerow([id, nome, genero, ano_lancamento, avaliacao])

    print("Título cadastrado com sucesso!\n")

# --------------------- Listar ------------------------------
def listar_titulos():
    with open(ARQUIVO, mode='r', encoding='utf-8') as file:
        reader = csv.reader(file)

        try:
            next(reader)  # cabeçalho
        except StopIteration:
            print("Arquivo vazio.\n")
            return

        print("\nID | Nome | Gênero | Ano | Avaliação")
        print("-" * 60)

        for row in reader:
            print(" | ".join(row))

        print("\n")

# --------------------- Atualizar ---------------------------
def atualizar_titulo():
    id = input("Digite o ID que deseja atualizar: ").strip()
    linhas = []
    atualizado = False

    with open(ARQUIVO, mode='r', encoding='utf-8') as file:
        reader = csv.reader(file)
        linhas = list(reader)

    for i in range(1, len(linhas)):
        if linhas[i][0] == id:
            print(f"Título atual: {linhas[i]}")
            linhas[i][1] = input("Novo nome: ").strip() or linhas[i][1]
            linhas[i][2] = input("Novo gênero: ").strip() or linhas[i][2]
            linhas[i][3] = input("Novo ano: ").strip() or linhas[i][3]
            linhas[i][4] = input("Nova avaliação: ").strip() or linhas[i][4]
            atualizado = True
            break

    if atualizado:
        with open(ARQUIVO, mode='w', newline='', encoding='utf-8') as file:
            writer = csv.writer(file)
            writer.writerows(linhas)
        print("Título atualizado com sucesso!")
    else:
        print("ID não encontrado.")

# --------------------- Excluir ------------------------------
def excluir_titulo():
    id = input("Digite o ID que deseja excluir: ").strip()
    linhas = []
    removido = False

    with open(ARQUIVO, mode='r', encoding='utf-8') as file:
        reader = csv.reader(file)
        linhas = list(reader)

    for i in range(1, len(linhas)):
        if linhas[i][0] == id:
            del linhas[i]
            removido = True
            break

    if removido:
        with open(ARQUIVO, mode='w', newline='', encoding='utf-8') as file:
            writer = csv.writer(file)
            writer.writerows(linhas)
        print("Título excluído com sucesso!")
    else:
        print("ID não encontrado.")

# --------------------- Relatório ----------------------------
def relatorio_pesquisa():
    filtro = input("Filtrar por (genero/ano): ").strip().lower()
    valor = input("Digite o valor do filtro: ").strip()
    contagem = 0

    with open(ARQUIVO, mode='r', encoding='utf-8') as file:
        reader = csv.reader(file)
        next(reader)

        print("\nID | Nome | Gênero | Ano | Avaliação")
        print("-" * 60)

        for row in reader:
            if filtro == "genero" and row[2].lower() == valor.lower():
                print(" | ".join(row))
                contagem += 1
            elif filtro == "ano" and row[3] == valor:
                print(" | ".join(row))
                contagem += 1

    print(f"\nTotal encontrados: {contagem}\n")