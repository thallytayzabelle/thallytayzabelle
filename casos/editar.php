<?php
require_once('conexao.php');

$bancoDados = new db();
$link = $bancoDados->conecta_mysql();

if (isset($_GET['id'])) {
    $id = intval($_GET['id']);

    $sql = "SELECT * FROM crimes WHERE id = $id";
    $resultado = mysqli_query($link, $sql);

    if (mysqli_num_rows($resultado) == 1) {
        $dados = mysqli_fetch_assoc($resultado);
    } else {
        echo "Usuario não encontrado.";
        exit;
    }
} else {
    echo "Id não informada.";
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $novoNome = $_POST['nome'];
    $novoEmail = $_POST['email'];
    $novoNovo_caso = $_POST['novo_caso'];
    $novaOpiniao = $_POST['opiniao'];

    $sqlUpdate = "UPDATE crimes SET
                    nome = '$novoNome',
                    email = '$novoEmail',
                    novo_caso = '$novoNovo_caso',
                    opiniao = '$novaOpiniao'
                  Where id = $id";

    if (mysqli_query($link, $sqlUpdate)) {
        header("Location: dados.php");
        exit;
    } else {
        echo "Erro ao atualizar.";
    }
}
?>

<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="css/style2.css">
    <title>Editar Opinião</title>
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

<div class="container">
    <div class="card">
        <h3 class="titulo-formulario">Editar Opinião</h3>

        <form method="post" action="">
            <label for="nome">Nome</label><br>
            <input type="text" id="nome" name="nome" class="campos" value="<?php echo $dados['nome']; ?>"required>
            <br><br>

            <label for="email">E-Mail</label><br>
            <input type="email" id="email" name="email" class="campos" value="<?php echo $dados['email']; ?>"required>
            <br><br>

            <label for="novo_caso">Sugestão para novo caso</label><br>
            <input type="text" id="novo_caso" name="novo_caso" class="campos" value="<?php echo $dados['novo_caso']; ?>"required>
            <br><br>

            <label for="opiniao">Opinião</label><br>
            <textarea  name="opiniao" class="campos-opiniao textarea-opiniao" required><?php echo $dados['opiniao']; ?></textarea>
            <br><br>

            <input type="submit" class="botao-enviar" value="Atualizar">
            <br><br>
            <a href="dados.php" class="voltar">Cancelar</a>
        </form>
    </div>
</div>

<br>
<footer>
    <h3>Informações Confidenciais</h3>
</footer>
    
<script src="script.js"></script>
</body>
</html>