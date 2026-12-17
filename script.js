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