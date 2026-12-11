<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="css/style2.css">
    <title>Caso Elize Matsunaga</title>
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
                <h3>Caso Elize Matsunaga</h3>
            <p>O caso de Elize Matsunaga foi um dos crimes mais chocantes e midiáticos do Brasil nos anos 2010. O assassinato do empresário Marcos Kitano Matsunaga, herdeiro da empresa Yoki, ganhou enorme repercussão pela brutalidade, pela vida luxuosa do casal e pelos detalhes revelados durante as investigações e o julgamento.</p>

            <h3>Quem eram Elize e Marcos Matsunaga?</h3>
            <p>Marcos Matsunaga era diretor executivo da Yoki, empresa tradicional do setor alimentício. Ele conheceu Elize em 2004 por meio de um site de acompanhantes. Com o tempo, os dois iniciaram um relacionamento, Marcos se divorciou da esposa anterior e se casou com Elize em 2009. O casal tinha uma filha e vivia em um apartamento de luxo na Vila Leopoldina, em São Paulo.</p>

            <h3>Motivação do Crime</h3>
            <p>A principal motivação apontada pela investigação foi a descoberta de novas traições de Marcos. Segundo Elize, o casamento era marcado por humilhações, controle psicológico e episódios de agressão. Ela afirmou ter confrontado o marido após contratar um detetive particular para confirmar uma infidelidade. A acusação sustentou que o crime teve motivação passional e vingança. Já a defesa tentou argumentar que Elize agiu sob forte emoção e em contexto de violência doméstica.</p>

            <h3>Execução</h3>
            <p>Na noite de 19 de maio de 2012, no apartamento de luxo do casal na Vila Leopoldina, em São Paulo, Elize Matsunaga e Marcos Matsunaga discutiram após ela descobrir novas traições do marido. Segundo a investigação, durante a discussão, Elize pegou uma pistola calibre .380 e atirou na cabeça de Marcos à curta distância, causando sua morte imediata.
Após o assassinato, ela permaneceu no apartamento e, horas depois, esquartejou o corpo do marido no banheiro do imóvel. Em seguida, colocou as partes do corpo em malas e sacos plásticos. Nos dias seguintes, dirigiu até regiões de mata em Cotia, na Grande São Paulo, onde abandonou os restos mortais em locais diferentes para dificultar a identificação e a investigação policial.
O crime começou a ser esclarecido quando partes do corpo foram encontradas por moradores da região. A polícia analisou câmeras de segurança, rastreamento do veículo e movimentações de Elize, chegando rapidamente ao apartamento do casal. Durante as investigações, ela acabou confessando ter matado e esquartejado Marcos Matsunaga.</p>

            <h3>Legado e Impacto</h3>
            <p>O caso Elize Matsunaga deixou um grande impacto na sociedade brasileira e se tornou um dos crimes mais marcantes da década de 2010. A brutalidade do assassinato e o fato de envolver uma família milionária fizeram o caso receber enorme atenção da mídia, permanecendo em debate por muitos anos.
O crime gerou discussões sobre relacionamentos abusivos, violência doméstica, saúde mental e crimes passionais. Muitas pessoas passaram a debater até que ponto situações de humilhação, traição e pressão psicológica podem influenciar atitudes extremas, embora nada justifique o assassinato cometido.
Além disso, o caso também levantou críticas sobre a forma como a mídia transforma crimes reais em espetáculos, expondo detalhes íntimos da vida dos envolvidos e causando forte comoção pública. A repercussão foi tão grande que o nome de Elize Matsunaga passou a ser frequentemente comparado a outros casos criminais famosos do Brasil.
Anos depois, o interesse pelo caso continuou através de reportagens, livros, documentários e principalmente da série da Netflix “Elize Matsunaga: Era Uma Vez um Crime”, lançada em 2021. A produção reacendeu debates sobre culpa, violência psicológica, manipulação emocional e ressocialização de pessoas condenadas.</p>
    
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
                <input type="text" id="novo_caso" name="novo_caso" class="campos-opiniao campo-bloqueado" value="Caso Elize Matsunaga" readonly>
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