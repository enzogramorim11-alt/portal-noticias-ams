  <script src="script.js"></script>
</body>
console.log("Portal de notícias carregado com sucesso!");

let nomeVisitante = prompt("Qual é o seu nome?");
alert("Olá, " + nomeVisitante + "! Bem-vindo ao Portal ETEC News.");
console.log("Visitante ativo: " + nomeVisitante);

let desejaNoticias = confirm("Deseja receber notificações sobre novas matérias?");
console.log("Aceitou receber notificações: " + desejaNoticias);
</html>