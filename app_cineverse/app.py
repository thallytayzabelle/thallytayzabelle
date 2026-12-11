import func_cineverse as FC

def menu():
    FC.inicializar_arquivo()

    while True:
        print("==========================")
        print("SISTEMA CINEVERSE - PYTHON")
        print("==========================")
        print("1 - Cadastrar título")
        print("2 - Listar títulos")
        print("3 - Atualizar título")
        print("4 - Excluir título")
        print("5 - Relatório de pesquisa")
        print("0 - Sair")
        print("==========================")

        opcao = input("Escolha uma opção: ").strip()

        if opcao == "1":
            FC.cadastrar_titulo()
        elif opcao == "2":
            FC.listar_titulos()
        elif opcao == "3":
            FC.atualizar_titulo()
        elif opcao == "4":
            FC.excluir_titulo()
        elif opcao == "5":
            FC.relatorio_pesquisa()
        elif opcao == "0":
            print("Saindo do sistema...")
            break
        else:
            print("Opção inválida, tente novamente!")

if __name__ == "__main__":
    menu()