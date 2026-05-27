console.log("Site carregado ❤️");

const titulo = document.querySelector(".hero h1");

titulo.addEventListener("click", () => {

    titulo.style.color = "#ffffff";

    setTimeout(() => {

        titulo.style.color = "#ff4fa3";

    }, 300);

});