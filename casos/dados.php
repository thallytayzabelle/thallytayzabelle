<?php
require_once('conexao.php');

$bancoDados = new db();
$link = $bancoDados->conecta_mysql();

$sql = "SELECT nome, email, novo_caso, opiniao, id FROM crimes";
$resultado = mysqli_query($link, $sql);
?>

<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="css/style2.css">
    <title>Opiniões Cadastradas</title>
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


<section>
    <h2>Opiniões Cadastradas</h2>

    <?php if (mysqli_num_rows($resultado) > 0): ?>
        <?php while($linha = mysqli_fetch_assoc($resultado)): ?>
            <div class="comentario-card">
                <p>
                    <strong>Nome:</strong> <?php echo $linha['nome']; ?>
                    <span class="espacador"></span>

                    <strong>E-mail:</strong> <?php echo $linha['email']; ?>
                    <span class="espacador"></span>

                    <strong>Nome do caso:</strong> <?php echo $linha['novo_caso']; ?>
                </p>
                <p class="opiniao-texto">
                    <strong>Opinião:</strong> <?php echo $linha['opiniao']; ?>
                </p>
                <div class="acoes-links">
                    <a class="botao-acao editar" href="editar.php?id=<?php echo $linha['id']; ?>">Editar</a>
                    <a class="botao-acao excluir" href="excluir.php?id=<?php echo $linha['id']; ?>" onclick="return confirmarExclusao()">Excluir</a>
                </div>    
            </div>                

        <?php endwhile; ?>
        <?php else: ?>
            <p>Nenhum usuário cadastrado.</p>
        <?php endif; ?>

        <br>
        <a href="index.php" class="botao-voltar">Voltar</a>
</section>

        <br>
        <footer>
            <h3>Informações Confidenciais</h3>
        </footer>

        <script src="script.js"></script>
        </body>
        </html>
    