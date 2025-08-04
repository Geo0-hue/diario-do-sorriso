function adicionarMensagem() {
  const entrada = document.getElementById("entrada");
  const lista = document.getElementById("lista");

  // Se o campo não estiver vazio
  if (entrada.value.trim() !== "") {
    // Cria um novo item na lista
    const item = document.createElement("li");
    item.textContent = entrada.value;
    lista.appendChild(item);

    // Limpa o campo
    entrada.value = "";
  } else {
    alert("Escreva algo bonito primeiro! 😊");
  }
}