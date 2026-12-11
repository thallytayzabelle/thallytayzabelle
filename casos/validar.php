<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="css/style2.css">
    <title>Cadastro</title>
</head>
<body>
    <header>
        <h1>Casos Criminais</h1>
        <br>

        <nav class="menu">
            <a href="index.php">Casos Criminais</a>
            <a href="dados.php">Opiniões</a>
            <a href="sobre.php">Sobre</a>
        </nav>

            <h1>Trabalho de Programação</h1>
    </header>
    <br>

<?php

require_once('conexao.php');

$nome = $_POST['nome'];
$email = $_POST['email'];
$novo_caso = $_POST['novo_caso'];
$opiniao = $_POST['opiniao'];

$bancoDados=new db();
$link=$bancoDados->conecta_mysql();

$sql="insert into crimes (nome, email, novo_caso, opiniao) values('$nome','$email','$novo_caso','$opiniao')";

mysqli_query($link, $sql);

?>

<br>
    <section>
        <h2>CADASTRO</h2>
        <br>

        <p>Cadastro realizado com sucesso!</p>

        <script> mensagemSucesso();</script>
        <a href="index.php">VOLTAR</a>

    </section>

<br>
<footer>
    <h3>Informações Confidenciais</h3>
</footer>

    <script src="script.js"></script>
</body>
</html>