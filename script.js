const botao = document.getElementById("menuButton");

botao.addEventListener("click", function() {
    alert("Nosso cardápio está chegando! ☕🐻");
});


const produtos = document.querySelectorAll(".menu-card");

produtos.forEach(function(produto) {

    produto.addEventListener("click", function() {

        const nome = produto.querySelector("h3").textContent;
        produto.classList.toggle("selected");

        alert("Você escolheu " + nome + "! Uma delícia! ☕");

    });

});
const botaoTopo = document.getElementById("voltarTopo");

botaoTopo.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
const elementos = document.querySelectorAll(".revelar");

const observador = new IntersectionObserver(function(entradas) {
    entradas.forEach(function(entrada) {
        if (entrada.isIntersecting) {
            entrada.target.classList.add("ativo");
        } else {
            entrada.target.classList.remove("ativo");
        }
    });
});
elementos.forEach(function(elemento) {
    observador.observe(elemento);
});
const linksMenu = document.querySelectorAll("nav a");

linksMenu.forEach(function(link) {
    link.addEventListener("click", function(event) {
        event.preventDefault();

        const destino = document.querySelector(link.getAttribute("href"));

        destino.scrollIntoView({
            behavior: "smooth"
        });
    });
});