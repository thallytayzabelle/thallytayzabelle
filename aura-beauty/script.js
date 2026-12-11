// MENU PARA CELULAR
 
const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");
 
menuBtn.addEventListener("click", function() {
 
    menu.classList.toggle("active");
 
    if (menu.classList.contains("active")) {
        menuBtn.textContent = "✕";
        menuBtn.setAttribute("aria-label", "Fechar menu");
    } else {
        menuBtn.textContent = "☰";
        menuBtn.setAttribute("aria-label", "Abrir menu");
    }
 
});
 
// FECHAR MENU AO CLICAR EM UM LINK
 
const links = document.querySelectorAll(".menu a");
 
links.forEach(function(link) {
 
    link.addEventListener("click", function() {
 
        menu.classList.remove("active");
        menuBtn.textContent = "☰";
        menuBtn.setAttribute("aria-label", "Abrir menu");
 
    });
 
});