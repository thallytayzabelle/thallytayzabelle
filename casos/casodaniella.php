<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="css/style2.css">
    <title>Caso Daniella Perez</title>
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
                <h3> Caso Daniella Perez</h3>
            <p> O assasinato da atriz Daniella Perez ocoreu em 28 de dezembro de 1992, no Rio de Janeiro. Aos 22 anos, ela foi brutalmente assasinada com 18 golpes de tesoura pelo ator Guilherme da Pádua e por sua esposa na época, Paula Thomaz. O crime causou grande comoção nacional e chocou o país.</p>

            <h3>Detalhes do Crime</h3>
            <p>Motivação: As investigações apontaram que Guilherme de Pádua, que fazia par romântico com Daniella na novela "De Corpo e Alma", premeditou o assasinato. Ele acreditava que seu papel estava perdendo destaque e nutria inveja e ressentimento da colega, além de buscar se promover através da proximidade com a mãe dela, a autora da novela, Glória Perez. </p>
            <p>Execução: Após as gravações nos estúdios da emissora, Daniella foi atraída para uma emboscada. Os assasinos seguiram com o carro da vítima até um matagal na Barra da Tijuca, onde cometeram o assasinato e bandonaram o corpo.</p>

            <h3>Julgamento e Condenação</h3>
            <p>Guilherme de Pádua Thomaz e Paula Thomaz foram julgados e condenados a mais de 19 anos de prisão por homicídio qualificado com motivo torpe. </p>
            <p>Ambos cumpriram cerca de 7 anos de pena em regime fechado antes de progredirem para o regime aberto, como determinava a lei da época.</p>

            <h3>Legado e Repercussão</h3>
            <p> O caso teve uma forte repercussão social e política, impulsionando a mudança na legislção penal brasileira. Graças a uma intensa campanha liderada por Glória Perez, o homícidio qualificado foi incluido na lista de crimes hediondos, o que aumentou significativamente o rigor das penas para esse tipo de crime. A memória e a história do crime continuam sendo amplamente documentadas e discutidas, com a minisérie documental Pacto Brutal, disponível no prime Video, trazendo uma reconstituição aprodundada dos autos do processo. Guilherme de Pádua morreu em novembro de 2022, vítima de um infarto.</p>
            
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
                <input type="text" id="novo_caso" name="novo_caso" class="campos-opiniao campo-bloqueado" value="Caso Daniella Perez" readonly>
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