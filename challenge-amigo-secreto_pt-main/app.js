//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.
const amigos = [];

function adicionarAmigo() {
  const input = document.getElementById('amigo');
  const nome = input.value.trim();

  if (!nome) {
    alert('Digite um nome válido!');
    return;
  }

  amigos.push(nome);
  atualizarLista();
  input.value = '';
  input.focus();
}

function atualizarLista() {
  const lista = document.getElementById('listaAmigos');
  lista.innerHTML = '';

  amigos.forEach((nome, i) => {
    const li = document.createElement('li');
    li.textContent = `${i + 1}. ${nome}`;
    lista.appendChild(li);
  });
}

function sortearAmigo() {
  if (amigos.length === 0) {
    alert('Adicione pelo menos um nome antes de sortear!');
    return;
  }

  const indiceSorteado = Math.floor(Math.random() * amigos.length);
  const sorteado = amigos[indiceSorteado];

  const resultado = document.getElementById('resultado');
  resultado.innerHTML = `<li>🎉 O amigo secreto é: <strong>${sorteado}</strong> 🎉</li>`;
}
