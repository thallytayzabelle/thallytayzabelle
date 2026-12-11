<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="css/style2.css">
    <title>Trabalho</title>
</head>
<body>


    <div class="formulario">
        <form action="validar.php" method="post" id="usuarios" target="">

            <label for="nome">Nome</label><br>
            <input type="text" id="nome" name="nome" class="campos" placeholder="Digite seu nome">
            <br><br>

            <label for="email">E-Mail</label><br>
            <input type="email" id="email" name="email" class="campos" placeholder="Digite seu E-Mail">
            <br><br>

            <label for="novo_caso">Sugestão para novo caso</label><br>
            <input type="text" id="novo_caso" name="novo_caso" class="campos" placeholder="Digite um novo caso">
            <br><br>

            <label for="opiniao">Opinião</label><br>
            <textarea  name="opiniao" class="campos" placeholder="Qual é a sua opinião sobre o caso?"></textarea>
            <br><br>

            <input type="submit" class="botao" name="Cadastrar">

        </form>
    </div>
    
    <script src="script.js"></script>
</body>
</html>