if (window.location.pathname.includes("index")) {
    alert("Bem-vindo ao site Lumina ");
}

function ampliar(img) {
    document.getElementById("modal").style.display = "flex";
    document.getElementById("imagem-ampliada").src = img.src;
}

function fechar() {
    document.getElementById("modal").style.display = "none";
}

function abrirPost(post) {
    document.getElementById("modalPost").style.display = "flex";
    document.getElementById("conteudoPost").innerHTML = post.innerHTML;
}

function fecharPost() {
    document.getElementById("modalPost").style.display = "none";
}