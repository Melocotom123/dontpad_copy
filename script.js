// Função para redirecionar ao clicar em "Go!"
document.getElementById("goButton").addEventListener("click", function () {
  let page = document.getElementById("pageInput").value.trim();

  if (page === "") {
    // Se não digitar nada, vai direto para o ChatGPT
    window.location.href = "https://chat.openai.com/";
  } else {
    // Se digitar algo, adiciona como parâmetro
    window.location.href = "https://chat.openai.com/?page=" + encodeURIComponent(page);
  }
});
