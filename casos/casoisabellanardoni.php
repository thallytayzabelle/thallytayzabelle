<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="css/style2.css">
    <title>Caso Isabella Nardoni</title>
</head>
<body>
    <header>
        <h1>Trabalho M2</h>
        <h2>Casos Criminiais</h2>

        <nav class="menu">
            <a href="index.php">Casos Criminais</a>
            <a href="dados.php">Opiniões</a>
            <a href="sobre.php">Sobre</a>
        </nav>

    </header>
        <div class="container">
            <div class="card">
                <h3> Caso Isabella Nardoni</h3>
            <p>O assassinato de Isabella Nardoni ocorreu em 29 de março de 2008, na cidade de São Paulo. A menina, de apenas 5 anos, foi encontrada após cair do sexto andar do prédio onde morava seu pai, Alexandre Nardoni, e sua madrasta, Anna Carolina Jatobá. As investigações conluíram que ela havia sido agredida e asfixiada antes de ser lançada pela janela.</p>

            <h3>Detalhes do Crime</h3>
            <p>Motivação: A motivação exata nunca foi confessada pelos responsáveis. Durante o julgamento, o Ministério Público sustentou que o crime ocorreu em um momento de desequilíbrio emocional do casal.</p>
            <p>Execução: Segundo a perícia, Isabella foi asfixiada dentro do apartamento e, ainda com vida, foi arremessada pela janela do sexto andar. Os laudos apontaram sinais de agressão e evidências de tentativa de alterar a cena do crime.</p>

            <h3>Julgamento e Condenação</h3>
            <p>Alexandre Nardoni e Anna Carolina Jatobá foram julgados em março de 2010. O júri popular considerou os dois culpados por homicídio triplamente qualificado e fraude pessoal.</p>
            <p>Alexandre Nardoni foi condenado a 31 anos, 1 mês e 10 dias de prisão. Anna Carolina Jatobá recebeu pena de 26 anos e 8 meses de prisão.</p>

            <h3>Legado e Repercussão</h3>
            <p> O caso teve enorme repercussão nacional e tornou-se um dos crimes mais conhecidos da história recente do Brasil. A ampla cobertura da mídia gerou debates sobre violência contra crianças, investigação criminal e funcionamento da Justiça. A perícia foi considerada fundamental para a condenação dos réus.</p>
            
        </div>

        <div class="card">
            <h3 class="titulo-formulario">Deixe sua Opinião sobre o Caso</h3>
            <br>
            <form action="validar.php" method="post">
                <label for="nome">Nome</label><br>
                <input type="text" id="nome" name="nome" class="campos-opiniao" required placeholder="Digite seu nome">
                <br>

                <label for="email">E-Mail</label><br>
                <input type="email" id="email" name="email" class="campos-opiniao" required placeholder="Digite seu E-Mail">
                <br>

                <label for="novo_caso">Caso Referente</label><br>
                <input type="text" id="novo_caso" name="novo_caso" class="campos-opiniao campo-bloqueado" value="Caso Isabella Nardoni" readonly>
                <br>

                <label for="opiniao">Opinião</label><br>
                <textarea  name="opiniao" class="campos-opiniao textarea-opiniao" required placeholder="Qual é a sua opinião sobre este caso?"></textarea>
                <br>

                <input type="submit" class="botao-enviar" value="Enviar Opinião">
            </form>
        </div>

        <a href="index.php" class="voltar"> Voltar</a>

        <script src="script.js"></script>
</div>
</body>
</html>